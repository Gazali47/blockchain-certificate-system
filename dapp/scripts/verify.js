const { ethers } = require("hardhat");

async function main() {
  const provider = new ethers.JsonRpcProvider("http://localhost:8545");

  // Sertifika contract address
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  // Tam ABI (issue ve verify)
  const abi = [
    "function issue(bytes32 id, bytes32 holderHash, string title, string issuer, uint64 expiresAt) external",
    "function verify(bytes32 id, bytes32 holderHash) view returns (bool valid, bool isRevoked, uint256 issuedAt, uint256 expiresAt, string memory title, string memory issuer)"
  ];

  // Contract instance
  const registry = new ethers.Contract(contractAddress, abi, provider);

  const certificateId = "0x752ee3d84466ee2563a345be45b3828a746c9b12df85ce5c05fd41cb61d30610";
  const studentNo = "221229005";
  const fullName = "Gazali Kepenç";
  const salt = "Test123";

  const payload = `${studentNo}|${fullName.toUpperCase().trim()}|${salt}`;
  const holderHash = ethers.keccak256(ethers.toUtf8Bytes(payload));

  console.log("Deployed at:", contractAddress);

  try {
    // view fonksiyonunu callStatic ile değil, direkt view çağrısı ile oku
    const [valid, isRevoked, issuedAt, expiresAt, title, issuer] = await registry.verify(certificateId, holderHash);

    console.log("Valid:", valid);
    console.log("Revoked:", isRevoked);
    console.log("Title:", title);
    console.log("Issuer:", issuer);
    console.log("Issued at:", issuedAt);
    console.log("Expires at:", expiresAt);

  } catch (error) {
    console.error("Fonksiyon çağrılırken hata:", error);
  }
}

main().catch(console.error);
