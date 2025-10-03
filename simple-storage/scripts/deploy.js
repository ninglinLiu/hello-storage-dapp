const { ethers } = require("hardhat");

async function main() {
  console.log("Starting deployment...");

  // Get the contract factory
  const SimpleStorage = await ethers.getContractFactory("SimpleStorage");

  // Deploy the contract
  console.log("Deploying SimpleStorage...");
  const simpleStorage = await SimpleStorage.deploy();

  // Wait for deployment to finish
  await simpleStorage.waitForDeployment();

  // Get the contract address
  const contractAddress = await simpleStorage.getAddress();
  
  console.log("✅ SimpleStorage deployed to:", contractAddress);
  console.log("📝 Contract address for frontend:", contractAddress);
  
  // Optional: Store an initial value
  console.log("Storing initial value of 42...");
  const storeTx = await simpleStorage.store(42);
  await storeTx.wait();
  
  // Retrieve and verify the stored value
  const retrievedValue = await simpleStorage.retrieve();
  console.log("✅ Initial value stored and verified:", retrievedValue.toString());
  
  console.log("\n🎉 Deployment complete!");
  console.log("📋 Next steps:");
  console.log("1. Copy the contract address above");
  console.log("2. Update the contract address in your frontend");
  console.log("3. Copy the ABI from artifacts/contracts/SimpleStorage.sol/SimpleStorage.json");
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
