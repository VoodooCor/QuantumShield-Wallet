# Обновление QuantumShield Wallet

## Для пользователя

1. Откройте https://github.com/VoodooCor/QuantumShield-Wallet/releases и найдите нужную версию.
2. Прочитайте `RELEASE_NOTES.md` и `CHANGELOG.md`: миграции vault, chain ID, model/image changes и breaking changes.
3. Скачайте новый Windows ZIP и `SHA256SUMS.txt`.
4. Проверьте SHA-256 скачанного ZIP.
5. Остановите worker через **«Пауза»** и закройте wallet.
6. Распакуйте новую версию в **новый каталог**. Не удаляйте старую версию до проверки запуска.
7. Перенесите только локальные runtime-настройки, если это указано в release notes. Seed, vault и приватные `.key` файлы в ZIP не входят и остаются на вашем устройстве.
8. Запустите новый EXE и проверьте network, address, balance и заголовок окна.

Откат выполняется запуском предыдущего проверенного EXE из сохранённого каталога. Если изменился Mainnet chain ID или формат genesis, следуйте только инструкции конкретного релиза и не подменяйте fingerprints вручную.

## Для владельца репозитория

Каждый релиз обязан иметь:

- новый tag и запись в `CHANGELOG.md`;
- `VERSION.json` с version, date, chain ID и binary hashes;
- воспроизводимый Windows ZIP и Source ZIP;
- новый `SHA256SUMS.txt`, созданный после всех изменений assets;
- результаты workspace/fuzz/frontend/native tests;
- совместимые Docker image IDs либо новые assets и отдельную инструкцию миграции.

Не меняйте опубликованные assets под тем же tag. Для любого исправления создавайте новый tag и новые hashes.
