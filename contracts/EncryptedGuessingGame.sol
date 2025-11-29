// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "@openzeppelin/contracts/access/Ownable.sol";
contract EncryptedGuessingGame {
    bytes public secretCiphertext;
    mapping(address => bytes) public encryptedGuesses;
    address public owner;
    bool public secretSet;
    event SecretSet(bytes ciphertext);
    event GuessSubmitted(address player, bytes ciphertext);
    event SecretMadePublic();
    event DecryptedValueSubmitted(address submitter, uint256 clearValue, bytes proof);
    constructor() {
        owner = msg.sender;
    }
    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }
    function setSecret(bytes calldata ct) external onlyOwner {
        secretCiphertext = ct;
        secretSet = true;
        emit SecretSet(ct);
    }
    function submitEncryptedGuess(bytes calldata guessCt) external {
        require(secretSet, "no secret");
        encryptedGuesses[msg.sender] = guessCt;
        emit GuessSubmitted(msg.sender, guessCt);
    }
    function makeSecretPublic() external onlyOwner {
        emit SecretMadePublic();
    }
    function submitDecryptedSecret(uint256 clearValue, bytes calldata proof) external {
        emit DecryptedValueSubmitted(msg.sender, clearValue, proof);
    }
    function getPlayerCiphertext(address p) external view returns (bytes memory) {
        return encryptedGuesses[p];
    }
}
