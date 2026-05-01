const { formatUnits } = require('./utils')

function listenToTransferEvents(contract) {
  contract.on('Transfer', (from, to, value, event) => {
    const amount = formatUnits(value, 6)
    console.log(`USDT Transfer detected:`)
    console.log(`  from  : ${from}`)
    console.log(`  to    : ${to}`)
    console.log(`  amount: ${amount}`)
    console.log(`  tx    : ${event.transactionHash}\n`)
  })
}

module.exports = {
  listenToTransferEvents,
}
