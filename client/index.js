import { ethers } from "ethers";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const abi = [
  "function owner() view returns (address)",
  "function certificates(bytes32) view returns (bytes32 id, bytes32 holderHash, string title, string issuer, uint64 issuedAt, uint64 expiresAt, bool revoked)",
  "function verify(bytes32 id, bytes32 holderHash) external view returns (bool valid, bool isRevoked, uint64 issuedAt, uint64 expiresAt, string memory title, string memory issuer)",
  "function issue(bytes32 id, bytes32 holderHash, string title, string issuer, uint64 expiresAt) external",
  "function revoke(bytes32 id) external"
];

function generateHolderHash(studentNo, fullName, salt) {
  const payload = `${studentNo}|${fullName.toUpperCase().trim()}|${salt}`;
  return ethers.keccak256(ethers.toUtf8Bytes(payload));
}

async function verifyCertificate(contract, certificateId, holderHash) {
  try {
    const result = await contract.verify(certificateId, holderHash);
    return result;
  } catch (error) {
    console.error("Doğrulama hatası:", error);
    return null;
  }
}

async function main() {
  console.log(" Blockchain Sertifika Doğrulama Sistemine Hoşgeldiniz!\n");
  
  try {
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL || "http://localhost:8545", undefined, {
      batchMaxCount: 1,
      staticNetwork: true
    });
    
    const contractAddress = process.env.CONTRACT_ADDRESS || "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    
    console.log(` RPC URL: ${process.env.RPC_URL || "http://localhost:8545"}`);
    console.log(` Kontrat Adresi: ${contractAddress}`);
    
    const contract = new ethers.Contract(contractAddress, abi, provider);
    
    try {
      const owner = await contract.owner();
      console.log(` Kontrat Sahibi: ${owner}`);
      console.log(" Kontrata bağlanıldı!\n");
    } catch (error) {
      console.log(" Kontrat sahibi alınamadı, devam ediliyor...");
    }

    rl.question("Sertifika ID (hex formatında, 64 karakter, 0x OLMADAN): ", async (id) => {
      rl.question("Öğrenci No: ", async (studentNo) => {
        rl.question("Ad Soyad: ", async (fullName) => {
          rl.question("Salt (rastgele gizli anahtar): ", async (salt) => {
            try {
              const certificateId = id.startsWith('0x') ? id : '0x' + id;
              const holderHash = generateHolderHash(studentNo, fullName, salt);
              
              console.log(`\ Sertifika Doğrulanıyor...`);
              console.log(`ID: ${certificateId}`);
              console.log(`Hash: ${holderHash}`);
              
              const result = await verifyCertificate(contract, certificateId, holderHash);
              
              if (result) {
                const [valid, isRevoked, issuedAt, expiresAt, title, issuer] = result;
                
                console.log(" DOĞRULAMA SONUCU");
                console.log(`Geçerli: ${valid ? "EVET " : "HAYIR "}`);
                console.log(` İptal Edilmiş: ${isRevoked ? "EVET " : "HAYIR "}`);
                console.log(` Başlık: ${title}`);
                console.log(` Veren: ${issuer}`);
                
                if (issuedAt && Number(issuedAt) > 0) {
                  console.log(` Verilme Tarihi: ${new Date(Number(issuedAt) * 1000).toLocaleDateString('tr-TR')}`);
                }
                
                if (expiresAt && Number(expiresAt) > 0) {
                  const expiryDate = new Date(Number(expiresAt) * 1000);
                  const now = new Date();
                  const isExpired = expiryDate < now;
                  console.log(` Son Geçerlilik: ${expiryDate.toLocaleDateString('tr-TR')} ${isExpired ? '(SÜRESİ DOLMUŞ )' : '(GEÇERLİ )'}`);
                } else {
                  console.log(` Son Geçerlilik: Süresiz `);
                }
                console.log("=".repeat(50));
              } else {
                console.log("Sertifika doğrulanamadı veya bulunamadı");
              }
            } catch (error) {
              console.log(" Hata:", error.message);
            } finally {
              rl.close();
            }
          });
        });
      });
    });
    
  } catch (error) {
    console.log(" Bağlantı hatası:", error.message);
    rl.close();
  }
}

main().catch(console.error);