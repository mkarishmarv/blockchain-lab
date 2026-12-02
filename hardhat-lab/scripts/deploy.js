const { ethers } = require("hardhat");
 
async function main() {
  const Factory = await ethers.getContractFactory("SimpleStorage");
  console.log("Deploying...");
  const c = await Factory.deploy();
  await c.waitForDeployment();
  console.log("Deployed to:", await c.getAddress());
  console.log("Before:", (await c.retrieve()).toString());
  await (await c.store(7)).wait();
  console.log("After :", (await c.retrieve()).toString());
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
