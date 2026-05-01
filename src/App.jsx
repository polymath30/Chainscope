import { useEffect, useState } from 'react'

const initialAddress = '0xdAC17F958D2ee523a2206206994597C13D831ec7'

function App() {
  const [address, setAddress] = useState(initialAddress)
  const [loading, setLoading] = useState(false)
  const [walletData, setWalletData] = useState(null)
  const [error, setError] = useState('')

  async function fetchWalletData(targetAddress) {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`/api/wallet/${targetAddress}`)
      if (!response.ok) {
        const payload = await response.json()
        throw new Error(payload.error || 'Unable to load wallet data')
      }
      const payload = await response.json()
      setWalletData(payload)
    } catch (err) {
      setError(err.message)
      setWalletData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWalletData(address)
  }, [])

  return (
    <div className="min-h-screen bg-[#1e1e1e] px-4 py-6 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 rounded-2xl border border-[#333] bg-[#2a2a2a] p-6 shadow-sm">
          <h1 className="text-3xl font-semibold text-white">ChainScope</h1>
          <p className="mt-2 max-w-2xl text-sm text-[#a0a0a0]">
            Developer dashboard for Ethereum wallet inspection and token monitoring.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#333] bg-[#2a2a2a] p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#a0a0a0]">Wallet Input</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">Analyze an address</h2>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  className="w-full rounded-xl border border-[#333] bg-[#1e1e1e] px-4 py-3 text-white outline-none placeholder:text-[#7a7a7a]"
                  placeholder="Enter Ethereum address"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                />
                <button
                  className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                  onClick={() => fetchWalletData(address)}
                  disabled={loading}
                >
                  {loading ? 'Analyzing…' : 'Analyze Wallet'}
                </button>
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-red-700 bg-[#3a1f1f] p-4 text-sm text-red-200">
                  {error}
                </div>
              )}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#333] bg-[#2a2a2a] p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-[#a0a0a0]">Wallet Overview</p>
                <p className="mt-5 text-sm text-[#a0a0a0]">Address</p>
                <p className="mt-2 text-white">{walletData?.shortAddress || '—'}</p>
                <p className="mt-6 text-sm text-[#a0a0a0]">ETH Balance</p>
                <p className="mt-2 text-4xl font-semibold text-white">{walletData?.ethBalance || '—'}</p>
              </div>

              <div className="rounded-2xl border border-[#333] bg-[#2a2a2a] p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-[#a0a0a0]">Token Analysis</p>
                <p className="mt-5 text-sm text-[#a0a0a0]">Token</p>
                <p className="mt-2 text-white">{walletData?.token.name || 'Tether USD'}</p>
                <p className="mt-6 text-sm text-[#a0a0a0]">Total Supply</p>
                <p className="mt-2 text-white">{walletData?.token.totalSupply || '99,082,909,926.966243'}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#333] bg-[#2a2a2a] p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.2em] text-[#a0a0a0]">Conversion Panel</p>
                <span className="rounded-full bg-[#161616] px-3 py-1 text-xs text-[#a0a0a0]">ETH / Wei</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#333] bg-[#1f1f1f] p-4">
                  <p className="text-sm text-[#a0a0a0]">1 ETH equals</p>
                  <p className="mt-2 text-lg font-semibold text-white">1,000,000,000,000,000,000 wei</p>
                </div>
                <div className="rounded-2xl border border-[#333] bg-[#1f1f1f] p-4">
                  <p className="text-sm text-[#a0a0a0]">Example conversion</p>
                  <p className="mt-2 text-lg text-white">0.02 ETH = 20,000,000,000,000,000 wei</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-[#333] bg-[#2a2a2a] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#a0a0a0]">Live Activity Feed</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">Recent Transfers</h2>
                </div>
                <span className="rounded-full bg-[#161616] px-3 py-1 text-xs text-[#a0a0a0]">Mock stream</span>
              </div>

              <div className="mt-6 space-y-4 overflow-hidden rounded-2xl border border-[#333] bg-[#1f1f1f] p-4">
                {walletData?.activity?.length ? (
                  walletData.activity.map((item) => (
                    <div key={item.txHash} className="space-y-2 border-b border-[#333] pb-4 last:border-b-0 last:pb-0">
                      <div className="flex items-center justify-between gap-3 text-sm text-[#a0a0a0]">
                        <span>{item.when}</span>
                        <span className="truncate">{item.txHash}</span>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <p className="text-sm text-[#a0a0a0]">From</p>
                        <p className="text-sm text-[#a0a0a0]">To</p>
                        <p className="break-all text-white">{item.from}</p>
                        <p className="break-all text-white">{item.to}</p>
                      </div>
                      <div className="mt-3 flex items-center justify-between rounded-xl bg-[#262626] px-4 py-3 text-sm">
                        <span className="text-[#a0a0a0]">Amount</span>
                        <span className="font-semibold text-white">{item.amount} USDT</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl bg-[#161616] p-6 text-center text-[#a0a0a0]">No transfer activity available.</div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
