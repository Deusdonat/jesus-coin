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
    await jesus.transfer(pair.address, E(1_000_000)); // simula la liquidità
    await jesus.setPair(pair.address);
  });

  it("supply fissa 777.777.777", async () => {
    expect(await jesus.totalSupply()).to.equal(E(777_777_777));
  });

  it("acquisto minimo 7", async () => {
    await expect(jesus.connect(pair).transfer(a.address, E(6))).to.be.revertedWithCustomError(jesus, "BuyTooSmall");
  });

  it("3 JESUS vanno a chi ha comprato prima", async () => {
    await jesus.connect(pair).transfer(a.address, E(100));
    expect(await jesus.balanceOf(a.address)).to.equal(E(100));
    await jesus.connect(pair).transfer(b.address, E(100));
    expect(await jesus.balanceOf(b.address)).to.equal(E(97));
    expect(await jesus.balanceOf(a.address)).to.equal(E(103));
  });

  it("vendita bloccata fuori dalle Ore Sacre", async () => {
    await jesus.connect(pair).transfer(a.address, E(100));
    await setTimeOfDay(5 * 3600);
    await expect(jesus.connect(a).transfer(pair.address, E(10))).to.be.revertedWithCustomError(jesus, "OutsideHolyHours");
  });

  it("vendita permessa alle 03:00 e 07:06, non alle 07:07", async () => {
    await jesus.connect(pair).transfer(a.address, E(100));
    await setTimeOfDay(3 * 3600);
    await jesus.connect(a).transfer(pair.address, E(10));
    await setTimeOfDay(7 * 3600 + 6 * 60);
    await jesus.connect(a).transfer(pair.address, E(10));
    await setTimeOfDay(7 * 3600 + 7 * 60);
    await expect(jesus.connect(a).transfer(pair.address, E(10))).to.be.revertedWithCustomError(jesus, "OutsideHolyHours");
  });

  it("trasferimenti tra wallet sempre liberi", async () => {
    await jesus.connect(pair).transfer(a.address, E(100));
    await setTimeOfDay(5 * 3600);
    await jesus.connect(a).transfer(b.address, E(1));
  });
});
