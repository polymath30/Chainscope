const express = require('express')
const path = require('path')
const cors = require('cors')
const ethers = require('ethers')
const { createProvider } = require('./provider')
const { getUsdtContract, fetchTokenData } = require('./contract')
const { formatUnits } = require('./utils')
const { sampleActivity } = require('./mockData')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    name: 'ChainScope API',
    version: '1.0.0',
  })
})

app.get('/api/wallet/:address', async (req, res) => {
  const address = req.params.address
  if (!ethers.utils.isAddress(address)) {
    return res.status(400).json({ error: 'Invalid Ethereum address' })
  }

  try {
    const provider = await createProvider()
    const balance = await provider.getBalance(address)
    const usdtContract = getUsdtContract(provider)
    const tokenData = await fetchTokenData(usdtContract)

    res.json({
      address,
      shortAddress: `${address.slice(0, 6)}...${address.slice(-4)}`,
      ethBalance: ethers.utils.formatEther(balance),
      token: {
        name: tokenData.name,
        symbol: 'USDT',
        totalSupply: formatUnits(tokenData.totalSupply, 6),
      },
      conversions: {
        oneEthInWei: ethers.utils.parseEther('1').toString(),
        example: {
          '0.02': ethers.utils.parseEther('0.02').toString(),
          '0.5': ethers.utils.parseEther('0.5').toString(),
        },
      },
      activity: sampleActivity,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

const staticPath = path.join(__dirname, 'dist')
app.use(express.static(staticPath))
app.get('*', (req, res) => {
  res.sendFile(path.join(staticPath, 'index.html'))
})

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`ChainScope backend listening on http://localhost:${port}`)
})
