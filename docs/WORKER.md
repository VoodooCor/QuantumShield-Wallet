# Домашний Mainnet worker

Эта настройка нужна только для вычислений на своём ПК. Для переводов и делегирования она не требуется.

## 1. Зависимости

Установите Docker Desktop и WSL 2 по [DEPENDENCIES.md](DEPENDENCIES.md). Включите Linux containers и дождитесь работающего Docker Engine:

```powershell
docker version --format '{{.Server.Version}}'
```

Загрузите все три production image из релиза:

```powershell
docker load -i QuantumShield-Inference-2026-12-19.tar.gz
docker load -i QuantumShield-Jupyter-2026-12-19.tar.gz
docker load -i QuantumShield-Jupyter-Gateway-2026-12-19.tar.gz
```

Ожидаемые exact IDs:

```text
sha256:c0d1a7ad935929b2fd1df3407eb6c48ba6d7623dca779ad13584bdbf714f852c
sha256:b727783f1391a9293142d4c8e5ffcd2941f2e1331713b99f6d82d411ab4791c7
sha256:701ffb4ef8bc4e5279da7998c3b0680efa30d4ad2f75b2afc6e01d19905a5812
```

### TinyLlama GPU/CPU

Для TinyLlama дополнительно загрузите multi-CUDA image (5,55 GB). Он поддерживает NVIDIA Pascal, Turing, Ampere, Ada, Hopper и RTX 50, а также CPU fallback:

```powershell
Invoke-WebRequest `
  -Uri "https://rpc.quantumshieldai.online/models/tinyllama-multicuda.tar.gz" `
  -OutFile "tinyllama-multicuda.tar.gz"
(Get-FileHash -Algorithm SHA256 "tinyllama-multicuda.tar.gz").Hash.ToLowerInvariant()
docker load -i "tinyllama-multicuda.tar.gz"
docker image inspect sha256:5c30554dee5173412348355da4c91d8adf69bb2c06f4f83ea9dd75a0ff55428e
```

Ожидаемый SHA-256 archive: `d00227038ef1845e27173102d61162ff26a0f183ed1bc0a4dbdefec5f3700f9e`.

Сохраните прежний `home-worker/worker.json`, затем используйте `home-worker/worker.tinyllama.json` как новый `worker.json`. Проверьте пути `owner_key_path` и `shutdown_file`. Для CPU-only установите в sandbox `"gpu": false`; для NVIDIA оставьте `true`. Не запускайте worker до загрузки exact image ID.

Model reference: `builtin:tinyllama-1.1b-chat-q4km-v1`. Raw SHA3-256 модели: `27dd93103d21600b967d9f8fac8e87f31ff30ed2c613a6fee1207ef3bce6b69f`. Отдельный GGUF доступен по адресу https://rpc.quantumshieldai.online/models/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf с SHA-256 `9fecc3b3cd76bba89d504f29b616eedf7da85b96540e490ca5824d3f7d2776a0`; он нужен только для воспроизводимой пересборки image, а не для `docker load`.

## 2. Приватные identities

Создайте каталог с ограниченным доступом, например `C:\QuantumShield-private`. Не используйте общий/GitHub каталог. Из корня распакованного bundle выполните:

```powershell
.\quantumshield-cli.exe --network mainnet keygen --output "C:\QuantumShield-private\owner.key"
.\quantumshield-cli.exe --network mainnet keygen --output "C:\QuantumShield-private\consensus.key"
.\quantumshield-cli.exe --network mainnet keygen --output "C:\QuantumShield-private\selection.key"
.\quantumshield-cli.exe --network mainnet keygen --output "C:\QuantumShield-private\libp2p.key"
```

Все четыре файла должны быть разными. CLI выводит публичный address и предупреждение о защите key file. Сохраните address owner и создайте `home-worker/owner-public.json`:

```json
{
  "address": "qsh1_ВАШ_PUBLIC_OWNER_ADDRESS"
}
```

Не публикуйте содержимое `.key` и не импортируйте его в GUI vault.

Проверьте пути в `home-worker/node.toml` и `home-worker/worker.json`: по умолчанию они указывают на `C:\QuantumShield-private`. При другом каталоге измените пути локально.

## 3. Self-stake и регистрация

Сначала запустите домашний worker через **«Отдать мощность» → «Запустить / продолжить»**, чтобы colocated node открыл loopback RPC `127.0.0.1:15410`. До registration worker не получит jobs. Дождитесь `caught_up` у node.

Пополните owner минимум на **100 000 QSH** (`10000000000000` base units). Это финансовая операция: проверьте address и сумму перед подписью.

После finalized funding выполните:

```powershell
.\quantumshield-cli.exe --network mainnet register-validator `
  --rpc http://127.0.0.1:15410 `
  --key "C:\QuantumShield-private\owner.key" `
  --consensus-key "C:\QuantumShield-private\consensus.key" `
  --selection-key "C:\QuantumShield-private\selection.key" `
  --commission-bps 500 `
  --self-stake 10000000000000 `
  --expiry-height ЗАМЕНИТЬ_НА_БУДУЩУЮ_ВЫСОТУ `
  --expected-chain-id 1628e963bc5955a0503a7620f1a102184799b77f3ac198da55d379f6e08dc468
```

Для operator RPC используйте loopback вашей ноды. Публичный RPC применяется для чтения состояния, но spending policy CLI требует loopback operator endpoint. Не передавайте приватные ключи на VPS.

Дождитесь finalized registration. `next_validator_id` назначается протоколом. Укажите полученный ID в `home-worker/node.toml` вместо примера `validator_id = 4`. Активация происходит на epoch transition; текущий epoch — 1440 блоков. Пока валидатор не входит в активный набор, оставьте `observer = true`: нода синхронизируется и проверяет блоки, но не создаёт proposals/votes. После epoch activation замените `observer = false` и перезапустите worker через Pause/Start для подписания.

## 4. Запуск

1. Запустите `quantumshield-wallet-mainnet.exe`.
2. Откройте **«Отдать мощность»**.
3. Нажмите **«Проверить Docker и CPU»**.
4. Выберите режим:
   - **«Только в простое»** — 1 CPU и ожидание 5 минут без ввода;
   - **«Всегда, в фоне»** — 2 CPU;
   - **«Ферма 24/7»** — все логические CPU.
5. Нажмите **«Запустить / продолжить»**.

RPC `127.0.0.1:15410`, metrics `127.0.0.1:16410` и access `127.0.0.1:18180` должны быть свободны. P2P использует port 4400. Не запускайте две копии одного home-worker bundle.

## 5. Pause и безопасность

**«Пауза»** останавливает node/worker через graceful requests и отменяет текущий Docker execution с cleanup. Не используйте force kill во время chain submission. После неопределённого RPC submit сначала проверьте finalized/pending state; автоматический restart отсутствует.

Приватные identities не входят в ZIP/GitHub. Публичный client API требует отдельного HTTPS gateway; loopback access не является публичным endpoint. Награды зависят от finalized jobs и не гарантируются.
