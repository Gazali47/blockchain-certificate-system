# 🎓 Blockchain Sertifika Doğrulama Sistemi

[![Docker](https://img.shields.io/badge/Docker-Enabled-blue)](https://www.docker.com/)
[![Hardhat](https://img.shields.io/badge/Hardhat-Ethereum-yellow)](https://hardhat.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)

Docker tabanlı blockchain altyapısı üzerinde çalışan, KVKK uyumlu akıllı kontrat sistemi ile sertifika oluşturma ve doğrulama platformu.

##  Özellikler

-  **Docker Container Mimari** - Multi-container development ortamı
-  **Akıllı Kontrat** - Ethereum tabanlı sertifika kayıt sistemi
-  **KVKK Uyumlu** - Hash tabanlı kişisel veri koruma
-  **CLI İstemci** - Terminal üzerinden doğrulama
-  **Test Otomasyonu** - Kapsamlı unit testler
-  **Güvenlik** - Salt + Hash ile veri güvenliği

##  Sistem Mimarisi

 Blockchain Certificate System
├──  Docker Compose
│ ├──  Hardhat Node (EVM)
│ └──  Node.js Client
├──  Smart Contract
│ ├── CertificateRegistry.sol
│ ├── Issue/Revoke/Verify
│ └── Event-based logging
└──  Client Application
├── Hash generation
└── Certificate verification


##  Teknolojiler

| Teknoloji | Açıklama |
|-----------|----------|
| **Docker** | Containerization ve orchestration |
| **Hardhat** | Ethereum development framework |
| **Solidity 0.8.20** | Akıllı kontrat programlama |
| **Ethers.js 6.x** | Blockchain etkileşimi |
| **Node.js 18+** | Runtime ortamı |


### Ön Koşullar
- Docker Desktop
- Node.js 18+
- Git

### 1. Projeyi İndirin
```bash
git clone https://github.com/Gazali47/blockchain-certificate-system.git
cd blockchain-certificate-system

### 2. Docker Ortamını Başlatın
docker-compose up -d

### 3. Akıllı Kontratı Deploy Edin
cd dapp
npx hardhat run scripts/deploy.js --network localhost

### 4. Örnek Sertifika Oluşturun
npx hardhat run scripts/issue-certificate.js

### 5. Client ile Doğrulama Yapın
cd client
set CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
set RPC_URL=http://localhost:8545
npm run start

> Github Adresi: https://github.com/Gazali47/blockchain-certificate-system.git