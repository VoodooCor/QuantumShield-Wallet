# Воспроизводимая сборка из исходников

Для обычного пользователя сборка не требуется. Используйте готовый Windows ZIP и проверяйте SHA-256.

## 1. Зависимости

Установите зависимости из [DEPENDENCIES.md](DEPENDENCIES.md): Rust `1.100.1`, Node.js `26.13.1`, Visual Studio Build Tools, Windows SDK, CMake, Ninja и Git.

Source ZIP распакуйте в отдельный каталог без приватных ключей. В корне должны находиться `Cargo.toml`, `Cargo.lock`, `rust-toolchain.toml`, `app/`, `cli/`, `compute/`, `node/` и другие workspace-каталоги.

## 2. Проверка зависимостей

```bash
rustc --version
cargo --version
node --version
npm --version
```

Rust должен быть `1.100.1`. Выполните:

```bash
rustup toolchain install 1.100.1 --profile minimal --component rustfmt,clippy
npm ci --prefix app --offline
```

Если локальный npm cache пуст, разрешённый вариант — `npm ci --prefix app` с доступом к npm registry. Lockfile не изменяйте.

## 3. Проверка перед релизом

```bash
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --locked --offline -- -D warnings
cargo test --workspace --locked --offline
cargo clippy --manifest-path fuzz/Cargo.toml --all-targets --locked --offline -- -D warnings
npm --prefix app run build
npm --prefix app test
```

## 4. Mainnet binaries

```bash
cargo build --release -p quantumshield-cli --locked --offline
cargo build --release -p quantumshield-node --locked --offline
cargo build --release -p quantumshield-compute --locked --offline
npm --prefix app run tauri build -- --no-bundle --features mainnet
```

Результаты:

```text
target/release/quantumshield-cli.exe
target/release/quantumshield-node.exe
target/release/quantumshield-worker.exe
target/release/quantumshield-wallet.exe
```

Не собирайте production wallet прямым `cargo build -p quantumshield-wallet`: для встроенного UI используется штатная Tauri build выше.

## 5. Проверка native запуска

Заголовок должен быть `QuantumShield Wallet · mainnet`. Native acceptance использует отдельный vault через абсолютный `QUANTUMSHIELD_WALLET_APP_DATA` и `QUANTUMSHIELD_HOME_WORKER`, поэтому реальные пользовательские данные не изменяются.

После сборки обновите `VERSION.json`, `CHANGELOG.md`, `RELEASE_NOTES.md`, release assets и `SHA256SUMS.txt`. Публикуйте новый tag; не заменяйте binaries под старой версией.
