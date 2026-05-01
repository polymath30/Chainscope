const { ethers } = require('./provider')

function createRandomWallet() {
  return ethers.Wallet.createRandom()
}

async function getEthBalance(providerInstance, address) {
  const balance = await providerInstance.getBalance(address)
  return balance
}

function formatBalance(balance) {
  return ethers.utils.formatEther(balance)
}

function parseEthAmount(amount) {
  return ethers.utils.parseEther(amount)
}

module.exports = {
  createRandomWallet,
  getEthBalance,
  formatBalance,
  parseEthAmount,
}
