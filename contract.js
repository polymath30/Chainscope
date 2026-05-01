const { ethers } = require('./provider')

const USDT_ADDRESS = '0xdAC17F958D2ee523a2206206994597C13D831ec7'
const USDT_ABI = [
  'function name() view returns (string)',
  'function totalSupply() view returns (uint256)',
  'event Transfer(address indexed from, address indexed to, uint256 value)',
]

function getUsdtContract(provider) {
  return new ethers.Contract(USDT_ADDRESS, USDT_ABI, provider)
}

async function fetchTokenData(contract) {
  const name = await contract.name()
  const totalSupply = await contract.totalSupply()
  return {
    name,
    totalSupply,
  }
}

module.exports = {
  USDT_ADDRESS,
  getUsdtContract,
  fetchTokenData,
}
