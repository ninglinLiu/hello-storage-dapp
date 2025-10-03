import { useState, useEffect } from 'react'
import { useAccount, useConnect, useDisconnect, useNetwork, useSwitchNetwork } from 'wagmi'
import { ethers } from 'ethers'
import SimpleStorageABI from '../abi/SimpleStorage.json'

// Contract configuration - UPDATE THIS AFTER DEPLOYMENT
// 合约配置 - 部署后请更新此地址
const CONTRACT_ADDRESS = 'YOUR_CONTRACT_ADDRESS_HERE' // Replace with deployed contract address

export default function Home() {
  // Wagmi hooks for wallet connection
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const { chain } = useNetwork()
  const { switchNetwork } = useSwitchNetwork()

  // State management
  const [contract, setContract] = useState<ethers.Contract | null>(null)
  const [inputValue, setInputValue] = useState<string>('')
  const [storedValue, setStoredValue] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null)

  // Initialize contract when wallet is connected
  useEffect(() => {
    if (isConnected && address && CONTRACT_ADDRESS !== 'YOUR_CONTRACT_ADDRESS_HERE') {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = provider.getSigner()
      const contractInstance = new ethers.Contract(
        CONTRACT_ADDRESS,
        SimpleStorageABI,
        signer
      )
      setContract(contractInstance)
      loadStoredValue(contractInstance)
    }
  }, [isConnected, address])

  // Load the currently stored value from the contract
  const loadStoredValue = async (contractInstance?: ethers.Contract) => {
    try {
      const contractToUse = contractInstance || contract
      if (!contractToUse) return

      setLoading(true)
      const value = await contractToUse.retrieve()
      setStoredValue(value.toString())
      setStatus({ type: 'info', message: 'Stored value loaded successfully / 存储值加载成功' })
    } catch (error: any) {
      console.error('Error loading stored value:', error)
      setStatus({ type: 'error', message: 'Failed to load stored value / 加载存储值失败' })
    } finally {
      setLoading(false)
    }
  }

  // Store a new value to the contract
  const storeValue = async () => {
    try {
      if (!contract) {
        throw new Error('Contract not connected / 合约未连接')
      }

      if (!inputValue || isNaN(Number(inputValue))) {
        throw new Error('Please enter a valid number / 请输入有效数字')
      }

      setLoading(true)
      setStatus({ type: 'info', message: 'Storing value on blockchain... / 正在区块链上存储值...' })

      // Store the value
      const tx = await contract.store(inputValue)
      setStatus({ type: 'info', message: 'Transaction sent! Waiting for confirmation... / 交易已发送！等待确认...' })

      // Wait for transaction confirmation
      await tx.wait()
      
      // Reload the stored value
      await loadStoredValue()
      
      setStatus({ type: 'success', message: 'Value stored successfully! / 值存储成功！' })
      setInputValue('') // Clear input

    } catch (error: any) {
      console.error('Error storing value:', error)
      setStatus({ 
        type: 'error', 
        message: error.message || 'Failed to store value / 存储值失败' 
      })
    } finally {
      setLoading(false)
    }
  }

  // Connect wallet
  const handleConnect = () => {
    const metaMaskConnector = connectors.find(connector => connector.name === 'MetaMask')
    if (metaMaskConnector) {
      connect({ connector: metaMaskConnector })
    }
  }

  // Switch to Sepolia network
  const handleSwitchNetwork = () => {
    if (switchNetwork) {
      switchNetwork(11155111) // Sepolia chain ID
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🚀 Hello Storage DApp
          </h1>
          <p className="text-lg text-gray-600">
            A simple Web3 DApp to store and retrieve numbers on the blockchain
          </p>
          <p className="text-sm text-gray-500 mt-2">
            一个简单的Web3去中心化应用，用于在区块链上存储和检索数字
          </p>
        </div>

        {/* Wallet Connection Card */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            🔗 Wallet Connection / 钱包连接
          </h2>
          
          {!isConnected ? (
            <div className="text-center">
              <button 
                className="btn-primary mb-4"
                onClick={handleConnect}
                disabled={loading}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full loading-spinner mr-2"></div>
                    Connecting...
                  </div>
                ) : (
                  'Connect MetaMask / 连接MetaMask'
                )}
              </button>
              <p className="text-sm text-gray-500">
                Make sure you have MetaMask installed and are on Sepolia testnet
                <br />
                请确保已安装MetaMask并在Sepolia测试网上
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                <div className="font-semibold text-gray-700 mb-1">Connected Account / 已连接账户:</div>
                <div className="text-gray-600 break-all">{address}</div>
              </div>
              
              {chain?.id !== 11155111 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800 text-sm mb-2">
                    Please switch to Sepolia testnet / 请切换到Sepolia测试网
                  </p>
                  <button 
                    className="btn-secondary text-sm"
                    onClick={handleSwitchNetwork}
                  >
                    Switch to Sepolia / 切换到Sepolia
                  </button>
                </div>
              )}
              
              <button 
                className="btn-secondary"
                onClick={() => disconnect()}
              >
                Disconnect / 断开连接
              </button>
            </div>
          )}
        </div>

        {/* Contract Interaction Card */}
        {isConnected && chain?.id === 11155111 && (
          <div className="card mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              📝 Contract Interaction / 合约交互
            </h2>
            
            {CONTRACT_ADDRESS === 'YOUR_CONTRACT_ADDRESS_HERE' && (
              <div className="status-error mb-4">
                ⚠️ Please update the CONTRACT_ADDRESS in the code with your deployed contract address
                <br />
                请在代码中更新CONTRACT_ADDRESS为您的部署合约地址
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label htmlFor="numberInput" className="block text-sm font-medium text-gray-700 mb-2">
                  Enter a number to store / 输入要存储的数字:
                </label>
                <input
                  id="numberInput"
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Enter a number... / 输入数字..."
                  className="input-field"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button 
                  className="btn-primary"
                  onClick={storeValue}
                  disabled={loading || !contract}
                >
                  {loading ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full loading-spinner mr-2"></div>
                      Storing... / 存储中...
                    </div>
                  ) : (
                    'Set Number / 设置数字'
                  )}
                </button>
                
                <button 
                  className="btn-secondary"
                  onClick={() => loadStoredValue()}
                  disabled={loading || !contract}
                >
                  {loading ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full loading-spinner mr-2"></div>
                      Loading... / 加载中...
                    </div>
                  ) : (
                    'Get Number / 获取数字'
                  )}
                </button>
              </div>

              {storedValue && (
                <div className="status-success">
                  <div className="font-semibold">Current stored value / 当前存储值:</div>
                  <div className="text-2xl font-mono mt-1">{storedValue}</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Network Info Card */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            🌐 Network Information / 网络信息
          </h2>
          <div className="space-y-3">
            <p className="text-gray-700">
              This DApp works on <strong>Sepolia Testnet</strong>
              <br />
              此DApp在<strong>Sepolia测试网</strong>上运行
            </p>
            <p className="text-sm text-gray-600">
              Get test ETH from: 
              <a 
                href="https://sepoliafaucet.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 underline ml-1"
              >
                Sepolia Faucet
              </a>
              <br />
              获取测试ETH: Sepolia水龙头
            </p>
          </div>
        </div>

        {/* Status Messages */}
        {status && (
          <div className={`mt-6 ${status.type === 'success' ? 'status-success' : status.type === 'error' ? 'status-error' : 'status-info'}`}>
            {status.message}
          </div>
        )}
      </div>
    </div>
  )
}
