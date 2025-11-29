const hre = require('hardhat');
async function main() {
  const Game = await hre.ethers.getContractFactory('EncryptedGuessingGame');
  const g = await Game.deploy();
  await g.deployed();
  console.log(g.address);
}
main().catch(e=>{console.error(e); process.exit(1);});