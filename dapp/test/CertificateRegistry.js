const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CertificateRegistry", function () {
  let registry;
  let owner;
  let otherAccount;

  beforeEach(async function () {
    [owner, otherAccount] = await ethers.getSigners();
    
    const CertificateRegistry = await ethers.getContractFactory("CertificateRegistry");
    registry = await CertificateRegistry.deploy();
  });

  it("Should deploy with correct owner", async function () {
    expect(await registry.owner()).to.equal(owner.address);
  });

  it("Should issue a certificate", async function () {
    const certificateId = ethers.hexlify(ethers.randomBytes(32));
    const holderHash = ethers.hexlify(ethers.randomBytes(32));
    const title = "Blockchain Developer Certificate";
    const issuer = "Konya Technical University";
    const expiresAt = 0;

    await registry.issue(certificateId, holderHash, title, issuer, expiresAt);
    
    const certificate = await registry.certificates(certificateId);
    expect(certificate.title).to.equal(title);
    expect(certificate.issuer).to.equal(issuer);
    expect(certificate.revoked).to.be.false;
  });

  it("Should verify a valid certificate", async function () {
    const certificateId = ethers.hexlify(ethers.randomBytes(32));
    const holderHash = ethers.hexlify(ethers.randomBytes(32));
    const title = "Test Certificate";
    const issuer = "Test University";
    const expiresAt = 0;

    await registry.issue(certificateId, holderHash, title, issuer, expiresAt);
    
    const result = await registry.verify(certificateId, holderHash);
    expect(result[0]).to.be.true; // valid
    expect(result[1]).to.be.false; // isRevoked
  });

  it("Should not verify with wrong hash", async function () {
    const certificateId = ethers.hexlify(ethers.randomBytes(32));
    const holderHash = ethers.hexlify(ethers.randomBytes(32));
    const wrongHash = ethers.hexlify(ethers.randomBytes(32));
    const title = "Test Certificate";
    const issuer = "Test University";
    const expiresAt = 0;

    await registry.issue(certificateId, holderHash, title, issuer, expiresAt);
    
    const result = await registry.verify(certificateId, wrongHash);
    expect(result[0]).to.be.false; // valid should be false
  });

  it("Should revoke a certificate", async function () {
    const certificateId = ethers.hexlify(ethers.randomBytes(32));
    const holderHash = ethers.hexlify(ethers.randomBytes(32));
    const title = "Test Certificate";
    const issuer = "Test University";
    const expiresAt = 0;

    await registry.issue(certificateId, holderHash, title, issuer, expiresAt);
    
    // İlk durumda revoked false olmalı
    let certificate = await registry.certificates(certificateId);
    expect(certificate.revoked).to.be.false;

    // İptal et
    await registry.revoke(certificateId);
    
    // İptal edildikten sonra revoked true olmalı
    certificate = await registry.certificates(certificateId);
    expect(certificate.revoked).to.be.true;
  });
});