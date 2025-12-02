pragma solidity ^0.8.20;

contract CertificateRegistry {
    address public owner;

    struct Certificate {
        bytes32 id;
        bytes32 holderHash;
        string title;
        string issuer;
        uint256 issuedAt;
        uint256 expiresAt;
        bool revoked;
    }

    mapping(bytes32 => Certificate) public certificates;

    event CertificateIssued(
        bytes32 indexed id,
        bytes32 indexed holderHash,
        string title,
        string issuer,
        uint256 issuedAt,
        uint256 expiresAt
    );

    event CertificateRevoked(bytes32 indexed id, uint256 revokedAt);

    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function issue(
        bytes32 id,
        bytes32 holderHash,
        string calldata title,
        string calldata issuer,
        uint256 expiresAt
    ) external onlyOwner {
        require(certificates[id].issuedAt == 0, "exists");

        uint256 nowTs = block.timestamp;

        certificates[id] = Certificate(id, holderHash, title, issuer, nowTs, expiresAt, false);

        emit CertificateIssued(id, holderHash, title, issuer, nowTs, expiresAt);
    }

    function revoke(bytes32 id) external onlyOwner {
        Certificate storage c = certificates[id];

        require(c.issuedAt != 0, "not found");
        require(!c.revoked, "already revoked");

        c.revoked = true;

        emit CertificateRevoked(id, block.timestamp);
    }

    function verify(bytes32 id, bytes32 holderHash)
        external
        view
        returns (
            bool valid,
            bool isRevoked,
            uint256 issuedAt,
            uint256 expiresAt,
            string memory title,
            string memory issuer
        )
    {
        Certificate memory c = certificates[id];
        if (c.issuedAt == 0) {
            return (false, false, 0, 0, "", "");
        }
        bool ok = (
            !c.revoked &&
            c.holderHash == holderHash &&
            (c.expiresAt == 0 || c.expiresAt >= block.timestamp)
        );
        return (ok, c.revoked, c.issuedAt, c.expiresAt, c.title, c.issuer);
    }
}
