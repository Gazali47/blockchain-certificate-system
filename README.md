# Blockchain Sertifika Doğrulama Sistemi

##  Özellikler
- Docker tabanlı blockchain altyapısı
- Akıllı kontrat ile sertifika yönetimi
- KVKK uyumlu hash tabanlı sistem
- CLI client ile doğrulama

##  Hızlı Başlangıç
1. `docker-compose up -d`
2. `cd dapp && npx hardhat run scripts/deploy.js --network localhost`
3. `cd client && npm run start`

##  Mimari
- Hardhat (Geliştirme ortamı)
- Ethereum Virtual Machine
- Docker Container'ları