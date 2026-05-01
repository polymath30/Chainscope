const ethers = require('ethers')

const RPC_URLS = [
  'https://rpc.ankr.com/eth', // preferred public RPC
  'https://eth-mainnet.public.blastapi.io',
]

async function createProvider() {
  for (const url of RPC_URLS) {
    const provider = new ethers.providers.JsonRpcProvider(url, 'homestead')
    try {
      await provider.getBlockNumber()
      if (url !== RPC_URLS[0]) {
        console.warn(`Using fallback RPC endpoint: ${url}`)
      }
      return provider
    } catch (error) {
      console.warn(`RPC endpoint failed: ${url} -> ${error.message}`)
    }
  }
  throw new Error('Unable to connect to any configured RPC endpoint')
}

module.exports = {
  ethers,
  createProvider,
}
