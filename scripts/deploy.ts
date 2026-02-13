
const { ethers } = require('hardhat');

async function main() {
  // Deploy MyContract
  const MyContract = await ethers.getContractFactory('StudentRegistry');
  const myContract = await MyContract.deploy();

  // Wait for the contract to be mined
  await myContract.waitForDeployment();
console.log(myContract)
  console.log('MyContract deployed to:', myContract.address);
}

// Run the deployment script
main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });