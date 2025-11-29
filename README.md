🔐 Encrypted Guessing Game — Fully Homomorphic Encryption (FHE) dApp

Built with FHE-VM, euint16 encrypted numbers, Zama Relayer, and Sepolia Testnet.

⭐ Overview

This dApp allows users to submit encrypted guesses using Fully Homomorphic Encryption.
The secret value and all guesses remain encrypted on-chain.
Only the contract owner can publish the encrypted secret for public decryption through the Zama Relayer.

This project demonstrates:

Storing encrypted data on-chain using the FHE-VM

Handling ciphertext with euint16

Public decryption flow using Relayer (0.3.0-5)

React UI for sending encrypted values

🚀 Features
✔ Owner

Set encrypted secret

Make secret publicly decryptable

✔ Player

Submit encrypted guesses

✔ Relayer

Performs public decryption

Returns cleartext + proof

Smart contract verifies proof

✔ UI

Beautiful minimalist modern UI

Wallet connect

Loading states + error toast

Works on MetaMask

📁 Project Structure
root/
 ├── contracts/
 │    └── EncryptedGuessingGame.sol
 ├── scripts/
 │    └── deploy.js
 ├── frontend/
 │    ├── src/
 │    │    ├── App.jsx
 │    │    ├── main.jsx
 │    │    ├── styles.css
 │    ├── public/
 │    │    └── index.html
 ├── hardhat.config.js
 ├── .env  (not committed)
 └── README.md

🔧 Tech Stack

Solidity 0.8.x

Hardhat

React + Vite

MetaMask

pnpm

FHE-VM Encrypted Types (euint16)

Relayer SDK 0.3.0-5

Relayer URL:

https://relayer.testnet.zama.org/

🛠 Installation
1. Clone
git clone https://github.com/YOUR_USERNAME/encrypted-guessing-game.git
cd encrypted-guessing-game

2. Install backend deps
pnpm install

3. Install frontend deps
cd frontend
pnpm install

🔑 Environment Setup

Create .env in project root:

SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
DEPLOYER_PRIVATE_KEY=0xYOUR_PRIVATE_KEY
RELAYER_URL=https://relayer.testnet.zama.org/
CONTRACT_ADDRESS=

📡 Deploy to Sepolia
npx hardhat run scripts/deploy.js --network sepolia


Copy the printed contract address into .env.

▶️ Start Frontend
cd frontend
pnpm run dev


Open browser at:

http://localhost:5173

🔄 Public Decryption Flow

Owner clicks Make Secret Public

Frontend calls the relayer:

/public_decrypt

returns: clearValue + proof

Frontend sends proof to the smart contract

Smart contract verifies via FHE-VM

📷 UI Preview

(You can add screenshots here later)

🧪 Testing

Compile contracts:

npx hardhat compile


Local test (optional):

npx hardhat test

🗂 Git Ignore

Important files not committed:

.env

node_modules

dist

artifacts

cache

🛡 Security

Never commit your private key

Never deploy without a relayer available

Encryption handled fully client-side

📜 License

MIT License

🙌 Credits

FHE-VM by Zama

Encrypted Types

Relayer SDK 0.3.0-5