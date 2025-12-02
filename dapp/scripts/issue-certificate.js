const { ethers } = require("hardhat");

async function main() {
  console.log("Örnek sertifika oluşturuluyor...");

  const provider = new ethers.JsonRpcProvider("http://localhost:8545");

  // Deploy eden owner hesabın private key'i
  const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
  const signer = new ethers.Wallet(privateKey, provider);

  console.log("Hesap adresi:", signer.address);

  const abi = [
    "function issue(bytes32 id, bytes32 holderHash, string title, string issuer, uint256 expiresAt) external"
  ];

  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  console.log("Kontrat adresi:", contractAddress);

  const registry = new ethers.Contract(contractAddress, abi, signer);

  // Her çağrıda benzersiz ID üret
  const certificateId = ethers.keccak256(ethers.toUtf8Bytes(Date.now().toString()));

  const studentNo = "221229005";
  const fullName = "Gazali Kepenç";
  const salt = "Test123";

  const payload = `${studentNo}|${fullName.toUpperCase().trim()}|${salt}`;
  const holderHash = ethers.keccak256(ethers.toUtf8Bytes(payload));

  const title = "Blockchain Developer Certificate";
  const issuer = "Konya Technical University";
  const expiresAt = 0;

  console.log("Sertifika bilgileri:");
  console.log("- ID:", certificateId);
  console.log("- Hash:", holderHash);
  console.log("- Başlık:", title);
  console.log("- Veren:", issuer);

  try {
    const tx = await registry.issue(certificateId, holderHash, title, issuer, expiresAt);
    console.log("Transaction gönderildi:", tx.hash);

    await tx.wait();
    console.log("Sertifika başarıyla oluşturuldu!");

    console.log("\nTEST VERİLERİ (Client'ta kullanın):");
    console.log("Sertifika ID:", certificateId);
    console.log("Öğrenci No:", studentNo);
    console.log("Ad Soyad:", fullName);
    console.log("Salt:", salt);

  } catch (error) {
    console.error("Hata:", error.message);
  }
}

main().catch(console.error);
