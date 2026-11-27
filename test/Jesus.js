const { expect } = require("chai");
const { ethers } = require("hardhat");
const { time } = require("@nomicfoundation/hardhat-toolbox/network-helpers");

const E = (n) => ethers.parseEther(String(n));

async function setTimeOfDay(seconds) {
  const now = await time.latest();
  const next = now - (now % 86400) + 86400 + seconds;
  await time.setNextBlockTimestamp(next);
}

describe("Jesus", () => {
  let jesus, owner, pair, a, b;
  beforeEach(async () => {
    [owner, pair, a, b] = await ethers.getSigners();
    jesus = await ethers.deployContract("Jesus");
    await jesus.transfer(pair.address, E(1_000_000)); // simulates liquidity
    await jesus.setPair(pair.address);
  });

  it("fixed supply 777,777,777", async () => {
    expect(await jesus.totalSupply()).to.equal(E(777_777_777));
  });

  it("minimum buy 7", async () => {
    await expect(jesus.connect(pair).transfer(a.address, E(6))).to.be.revertedWithCustomError(jesus, "BuyTooSmall");
  });

  it("3 JESUS go to the previous buyer", async () => {
    await jesus.connect(pair).transfer(a.address, E(100));
    expect(await jesus.balanceOf(a.address)).to.equal(E(100));
    await jesus.connect(pair).transfer(b.address, E(100));
    expect(await jesus.balanceOf(b.address)).to.equal(E(97));
    expect(await jesus.balanceOf(a.address)).to.equal(E(103));
  });

  it("sell blocked outside the Holy Hours", async () => {
    await jesus.connect(pair).transfer(a.address, E(100));
    await setTimeOfDay(5 * 3600);
    await expect(jesus.connect(a).transfer(pair.address, E(10))).to.be.revertedWithCustomError(jesus, "OutsideHolyHours");
  });

  it("sell allowed at 03:00 and 07:06, not at 07:07", async () => {
    await jesus.connect(pair).transfer(a.address, E(100));
    await setTimeOfDay(3 * 3600);
    await jesus.connect(a).transfer(pair.address, E(10));
    await setTimeOfDay(7 * 3600 + 6 * 60);
    await jesus.connect(a).transfer(pair.address, E(10));
    await setTimeOfDay(7 * 3600 + 7 * 60);
    await expect(jesus.connect(a).transfer(pair.address, E(10))).to.be.revertedWithCustomError(jesus, "OutsideHolyHours");
  });

  it("wallet-to-wallet transfers always free", async () => {
    await jesus.connect(pair).transfer(a.address, E(100));
    await setTimeOfDay(5 * 3600);
    await jesus.connect(a).transfer(b.address, E(1));
  });
});
