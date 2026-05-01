const { createProvider } = require('./provider')
const { createRandomWallet, getEthBalance, formatBalance, parseEthAmount } = require('./wallet')
const { getUsdtContract, fetchTokenData } = require('./contract')
const { formatUnits, toEth, toWei } = require('./utils')
const { listenToTransferEvents } = require('./events')
const { runHelperSamples } = require('./chainUtils')

function printSummary(wallet, ethBalance, tokenInfo) {
  const formattedSupply = formatUnits(tokenInfo.totalSupply, 6)
  console.log('\n========================================')
  console.log('   ChainScope CLI v1.0')
  console.log('   Developer utility for DeFi inspection')
  console.log('========================================')
  console.log(`Wallet          : ${wallet.address}`)
  console.log(`ETH Balance     : ${formatBalance(ethBalance)} ETH`)
  console.log('\nToken Analysis:')
  console.log(`- Name          : ${tokenInfo.name}`)
  console.log(`- Total Supply  : ${formattedSupply} ${tokenInfo.name}`)
  console.log('========================================\n')
}

async function main() {
  console.log('Starting ChainScope...')
  const provider = await createProvider()
  const wallet = createRandomWallet()
  const ethBalance = await getEthBalance(provider, wallet.address)

  const usdtContract = getUsdtContract(provider)
  const tokenInfo = await fetchTokenData(usdtContract)

  await printSummary(wallet, ethBalance, tokenInfo)

  const exampleEth = '0.02'
  const weiValue = parseEthAmount(exampleEth)
  console.log(`Converted ${exampleEth} ETH to Wei: ${weiValue.toString()}`)
  console.log(`Converted back to ETH: ${toEth(weiValue)}\n`)

  listenToTransferEvents(usdtContract)

  await runHelperSamples(ethBalance)

  console.log('Listening for live USDT transfers for 20 seconds...')
  await new Promise((resolve) => setTimeout(resolve, 20000))
  console.log('Finished ChainScope run.')
  process.exit(0)
}

main().catch((error) => {
  console.error('ChainScope error:', error)
  process.exit(1)
})
