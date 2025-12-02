const { expect } = require("chai");
const { ethers } = require("hardhat");

function generateHolderHash(studentNo, fullName, salt) {
  const payload = `${studentNo}|${fullName.toUpperCase().trim()}|${salt}`;
  return ethers.keccak256(ethers.toUtf8Bytes(payload));
}

describe("CertificateRegistry Testleri", function () {
  let registry, owner, nonOwner;
  const STUDENT_NO = "221229005";
  const FULL_NAME = "Gazali Kepenç";
  const SALT = "Test123";
  const TITLE = "Blockchain Developer Certificate";
  const ISSUER = "Konya Technical University";

  beforeEach(async function () {
    [owner, nonOwner] = await ethers.getSigners();
    const CertificateRegistry = await ethers.getContractFactory("CertificateRegistry");
    registry = await CertificateRegistry.deploy();
    await registry.deployed();
  });

  it("Owner doğru atanmış olmalı", async function () {
    expect(await registry.owner()).to.equal(owner.address);
  });

  it("Sertifika issue yalnızca owner tarafından yapılabilmeli", async function () {
    const certId = ethers.keccak256(ethers.toUtf8Bytes(Date.now().toString()));
    const holderHash = generateHolderHash(STUDENT_NO, FULL_NAME, SALT);

    await expect(registry.connect(nonOwner).issue(certId, holderHash, TITLE, ISSUER, 0))
      .to.be.revertedWith("not owner");
  });

  it("Sertifika başarıyla oluşturulmalı ve doğrulanmalı", async function () {
    const certId = ethers.keccak256(ethers.toUtf8Bytes(Date.now().toString()));
    const holderHash = generateHolderHash(STUDENT_NO, FULL_NAME, SALT);

    await expect(registry.issue(certId, holderHash, TITLE, ISSUER, 0))
      .to.emit(registry, "CertificateIssued");

    const [valid, isRevoked, issuedAt, expiresAt, title, issuer] = await registry.verify(certId, holderHash);
    expect(valid).to.be.true;
    expect(isRevoked).to.be.false;
    expect(title).to.equal(TITLE);
    expect(issuer).to.equal(ISSUER);
  });

  it("İptal edilen sertifika doğrulanamamalı", async function () {
    const certId = ethers.keccak256(ethers.toUtf8Bytes(Date.now().toString()));
    const holderHash = generateHolderHash(STUDENT_NO, FULL_NAME, SALT);

    await registry.issue(certId, holderHash, TITLE, ISSUER, 0);
    await registry.revoke(certId);

    const [valid, isRevoked] = await registry.verify(certId, holderHash);
    expect(valid).to.be.false;
    expect(isRevoked).to.be.true;
  });
});
