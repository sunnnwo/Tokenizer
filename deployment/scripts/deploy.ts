import { network } from "hardhat";
const { ethers } = await network.getOrCreate();

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");
  if (balance === 0n) {
    throw new Error(
      "Insufficient funds! Please get some Sepolia ETH from a faucet.",
    );
  }

  // Mint 1,000,000 SW42 (18 decimals)
  const initialSupply = 1_000_000n * 10n ** 18n;
  const Token = await ethers.getContractFactory("SunWoo42");
  const token = await Token.deploy(initialSupply);
  await token.waitForDeployment();

  console.log("SunWoo42 deployed to:", await token.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
