import React, { useEffect, useState } from "react";
import { ethers } from "ethers";

const RELAYER_URL = import.meta.env.VITE_RELAYER_URL || "https://relayer.testnet.zama.org/";
const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || "REPLACE_CONTRACT";

function waitForRelayerSdk(timeout = 8000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    (function check() {
      if (window.relayerSdk) return resolve(window.relayerSdk);
      if (Date.now() - start > timeout) return reject(new Error("relayerSdk not found"));
      setTimeout(check, 100);
    })();
  });
}

export default function App() {
  const [account, setAccount] = useState(null);
  const [status, setStatus] = useState("");
  const [input, setInput] = useState("");

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: "eth_accounts" }).then((a) => setAccount(a && a[0] ? a[0] : null));
      window.ethereum.on?.("accountsChanged", (accounts) => setAccount(accounts && accounts[0] ? accounts[0] : null));
    }
  }, []);

  async function connect() {
    try {
      if (!window.ethereum) return setStatus("No wallet");
      const a = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(a[0]);
      setStatus("Connected");
    } catch (e) {
      setStatus("Wallet connect failed");
    }
  }

  async function ownerSetSecret() {
    try {
      setStatus("Preparing encryption");
      const sdk = await waitForRelayerSdk();
      let enc;
      if (typeof sdk.encrypt === "function") enc = await sdk.encrypt({ value: parseInt(input || "42", 10) });
      else if (typeof sdk.encrypt8 === "function") enc = await sdk.encrypt8(parseInt(input || "42", 10));
      else enc = { ciphertext: ethers.utils.hexlify(ethers.utils.toUtf8Bytes(String(parseInt(input || "42", 10)))) };
      const ct = enc.ciphertext || enc;
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const abi = ["function setSecret(bytes calldata) external"];
      const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
      setStatus("Sending transaction");
      const tx = await contract.setSecret(ct);
      await tx.wait();
      setStatus("Secret set on-chain");
    } catch (e) {
      setStatus("Error: " + (e?.message || e));
    }
  }

  async function submitGuess() {
    try {
      setStatus("Preparing guess encryption");
      const sdk = await waitForRelayerSdk();
      let enc;
      if (typeof sdk.encrypt === "function") enc = await sdk.encrypt({ value: parseInt(input || "7", 10) });
      else if (typeof sdk.encrypt8 === "function") enc = await sdk.encrypt8(parseInt(input || "7", 10));
      else enc = { ciphertext: ethers.utils.hexlify(ethers.utils.toUtf8Bytes(String(parseInt(input || "7", 10)))) };
      const ct = enc.ciphertext || enc;
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const abi = ["function submitEncryptedGuess(bytes calldata) external"];
      const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
      setStatus("Sending guess tx");
      const tx = await contract.submitEncryptedGuess(ct);
      await tx.wait();
      setStatus("Guess submitted");
    } catch (e) {
      setStatus("Error: " + (e?.message || e));
    }
  }

  async function publicDecrypt() {
    try {
      setStatus("Fetching ciphertext");
      const rpc = import.meta.env.VITE_READ_RPC || "https://rpc.sepolia.org";
      const provider = new ethers.providers.JsonRpcProvider(rpc);
      const abi = ["function secretCiphertext() view returns (bytes)"];
      const readContract = new ethers.Contract(CONTRACT_ADDRESS, abi, provider);
      const ct = await readContract.secretCiphertext();
      const sdk = await waitForRelayerSdk();
      setStatus("Calling relayer");
      const res = await sdk.publicDecrypt(ct, { relayerUrl: RELAYER_URL });
      setStatus("Relayer response: " + JSON.stringify(res));
    } catch (e) {
      setStatus("Error: " + (e?.message || e));
    }
  }

  return (
    <div className="page">
      <div className="nav">
        <div className="logo">🔐 FHE Guess</div>
        <div className="acct">{account || "Not connected"}</div>
      </div>
      <main className="container">
        <section className="panel">
          <h2>Encrypted Guessing Game</h2>
          <p className="muted">Owner sets encrypted secret. Players submit encrypted guesses. Use relayer to decrypt.</p>
          <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="enter number" />
          <div className="controls">
            <button onClick={connect}>Connect</button>
            <button onClick={ownerSetSecret}>Owner Set Secret</button>
            <button onClick={submitGuess}>Submit Guess</button>
            <button onClick={publicDecrypt}>Public Decrypt</button>
          </div>
          <div className="status">{status}</div>
        </section>
        <section className="side">
          <div className="card">
            <h3>How to use</h3>
            <ol>
              <li>Connect MetaMask (Sepolia)</li>
              <li>Owner: Set Secret using deployer account</li>
              <li>Players: Submit Guess</li>
              <li>Click Public Decrypt to call relayer</li>
            </ol>
          </div>
        </section>
      </main>
    </div>
  );
}
