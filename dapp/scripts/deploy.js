const { ethers } = require("hardhat");

async function main() {
  console.log(" CertificateRegistry kontratı deploy ediliyor...");
  
  const CertificateRegistry = await ethers.getContractFactory("CertificateRegistry");
  const registry = await CertificateRegistry.deploy();
  
  await registry.waitForDeployment();
  const address = await registry.getAddress();
  
  console.log(" CertificateRegistry deployed to:", address);
  console.log(" Kontrat sahibi:", await registry.owner());
  console.log("\n Client için environment variable:");
  console.log(`CONTRACT_ADDRESS="${address}"`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});