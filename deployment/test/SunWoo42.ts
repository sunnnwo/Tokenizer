import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.getOrCreate();

describe("SunWoo42", function () {
  it("mints initial supply to deployer", async function () {
    const [deployer] = await ethers.getSigners();
    const initialSupply = 1_000_000n * 10n ** 18n;

    const Token = await ethers.getContractFactory("SunWoo42");
    const token = await Token.deploy(initialSupply);
    await token.waitForDeployment();

    const balance = await token.balanceOf(deployer.address);
    expect(balance).to.equal(initialSupply);
  });

  it("has correct name and symbol", async function () {
    const [deployer] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("SunWoo42");
    const token = await Token.deploy(1_000_000n * 10n ** 18n);
    await token.waitForDeployment();

    expect(await token.name()).to.equal("SunWoo42");
    expect(await token.symbol()).to.equal("SW42");
  });
});
