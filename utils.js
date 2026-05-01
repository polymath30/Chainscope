const { ethers } = require('./provider')

const { formatUnits: ethersFormatUnits, formatEther, parseEther } = ethers.utils
let formatter = ethers.utils

function toWei(ethAmount) {
  return parseEther(ethAmount)
}

function toEth(weiAmount) {
  return formatter.formatEther(weiAmount)
}

function formatUnits(value, decimals) {
  return ethersFormatUnits(value, decimals)
}

function bigNumberToString(value) {
  return value.toString()
}

module.exports = {
  toWei,
  toEth,
  formatUnits,
  bigNumberToString,
}
