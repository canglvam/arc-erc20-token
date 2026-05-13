const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  const initialHolder = "0x49069105beB03c27063dC3c1d0059FDF2D5C09b8";

  console.log("Deploying MyToken...");
  console.log("Deployer:", deployer.address);
  console.log("Initial holder:", initialHolder);

  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const token = await MyToken.deploy(initialHolder);

  await token.waitForDeployment();

  const contractAddress = await token.getAddress();
  console.log("MyToken deployed to:", contractAddress);
  console.log("View on https://testnet.arcscan.app/address/" + contractAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
