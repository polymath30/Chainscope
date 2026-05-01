const { ethers } = require('./provider')
const { bigNumberToString } = require('./utils')

const cachedUtils = ethers.utils

function formatEthFromWei(weiValue) {
  return cachedUtils.formatEther(weiValue)
}

function formatEthFromWeiDynamic(weiValue) {
  return ethers['utils']['formatEther'](weiValue)
}

function nestedBalanceDisplay(balance) {
  return ethers.utils.formatEther(ethers.BigNumber.from(balance.toString()))
}

async function runHelperSamples(balance) {
  console.log('--- utility helper samples ---')
  console.log('Nested display      :', nestedBalanceDisplay(balance))
  console.log('Cached utils format :', formatEthFromWei(balance))
  console.log('Dynamic utils format:', formatEthFromWeiDynamic(balance))
  console.log('BigNumber string    :', bigNumberToString(balance))
  console.log('-------------------------------\n')
}

module.exports = {
  runHelperSamples,
}
