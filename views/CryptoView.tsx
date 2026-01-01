
import React, { useContext, useMemo, useState, useEffect, useCallback } from 'react';
import { DataContext } from '../context/DataContext';
import Card from '../components/Card';
import { 
    AdvancedCryptoAsset, 
    HistoricalDataPoint, 
    Transaction, 
    NewsArticle, 
    PriceAlert, 
    StakingPool, 
    DeFiProtocol, 
    GovernanceProposal, 
    DappStoreItem, 
    SmartContractInteraction,
    AdvancedNFTAsset,
    TransactionType,
    TransactionStatus,
    BlockchainNetwork,
    GasPrices
} from '../types';
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
    LineChart, Line 
} from 'recharts';
import { 
    EthereumIcon, SwapIcon, StakeIcon, SecurityShieldIcon, GovernanceIcon, BridgeIcon, DappIcon, AIIcon 
} from '../constants';
import { 
    formatCurrency, shortenAddress, timeAgo, getChainInfo, generateUniqueId, getNetworkExplorerUrl 
} from '../utils';
import { askGemini, getMarketSentimentAnalysis, getPricePredictionAnalysis, getContractAuditAnalysis } from '../services/geminiService';

// --- MOCK DATA GENERATORS ---
/**
 * Generates mock transaction data for demonstration.
 * Fixed type widening issue for 'status' by explicitly typing the created object.
 */
const generateMockTransactions = (count: number): Transaction[] => {
    const assets = ['ETH', 'BTC', 'SOL', 'USDC', 'MATIC'];
    const types: TransactionType[] = ['buy', 'sell', 'send', 'receive', 'stake', 'unstake', 'swap'];
    const networks: BlockchainNetwork[] = ['Ethereum', 'Polygon', 'Solana', 'Arbitrum', 'Optimism'];
    return Array.from({ length: count }, (_, i) => {
        const tx: Transaction = {
            id: `tx-${i}-${Date.now()}`,
            type: types[Math.floor(Math.random() * types.length)],
            status: (Math.random() > 0.1 ? 'completed' : 'pending') as TransactionStatus,
            asset: assets[Math.floor(Math.random() * assets.length)],
            amount: Math.random() * 10,
            valueUSD: Math.random() * 5000,
            timestamp: Date.now() - Math.floor(Math.random() * 90 * 24 * 60 * 60 * 1000),
            network: networks[Math.floor(Math.random() * networks.length)],
            txHash: `0x${Math.random().toString(16).slice(2)}`,
            feeUSD: Math.random() * 5,
        };
        return tx;
    }).sort((a, b) => b.timestamp - a.timestamp);
};

const generateMockHistoricalData = (days: number): HistoricalDataPoint[] => {
    let value = 45000;
    const now = Date.now();
    return Array.from({ length: days }, (_, i) => {
        value *= 1 + (Math.random() - 0.48) * 0.03;
        return {
            timestamp: now - (days - i - 1) * 24 * 60 * 60 * 1000,
            value: Math.max(10000, value),
        };
    });
};

const generateAdvancedCryptoAssets = (baseAssets: any[]): AdvancedCryptoAsset[] => {
    return baseAssets.map(asset => ({
        ...asset,
        price: asset.value / asset.amount,
        change24h: (Math.random() - 0.5) * 8,
        marketCap: asset.value * 100000,
        volume24h: asset.value * 500,
        sparkline: Array.from({ length: 20 }, () => (Math.random() - 0.5) * 10 + 100),
        logoUrl: `https://picsum.photos/seed/${asset.ticker}/64/64`,
        symbol: asset.ticker,
    }));
};

// --- SUB-COMPONENTS ---

const AssetSparkline: React.FC<{ data: number[]; color: string }> = ({ data, color }) => (
    <div className="h-10 w-24">
        <ResponsiveContainer>
            <LineChart data={data.map(v => ({ value: v }))}>
                <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    </div>
);

const GasTracker: React.FC<{ prices: GasPrices }> = ({ prices }) => (
    <div className="flex items-center space-x-4 text-sm bg-slate-900/50 p-2 px-4 rounded-xl border border-slate-700/50">
        <span className="text-slate-400 font-medium">Gas:</span>
        <div className="flex items-center space-x-3 font-mono text-xs">
            <span title="Standard" className="text-slate-300">🐢 {prices.standard}</span>
            <span title="Fast" className="text-cyan-400">🚗 {prices.fast}</span>
            <span title="Rapid" className="text-amber-400">🚀 {prices.rapid}</span>
        </div>
    </div>
);

// --- MAIN VIEW ---

const CryptoView: React.FC = () => {
    const context = useContext(DataContext);
    if (!context) throw new Error("CryptoView must be within a DataProvider.");
    
    const { cryptoAssets, walletInfo, virtualCard, connectWallet, issueCard, buyCrypto, nftAssets, mintNFT } = context;
    
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [gasPrices, setGasPrices] = useState<GasPrices>({ standard: 35, fast: 42, rapid: 50 });
    const [transactions] = useState(() => generateMockTransactions(50));
    const [historicalData] = useState(() => generateMockHistoricalData(30));
    const [aiResponse, setAiResponse] = useState<string | null>(null);
    const [isAiLoading, setIsAiLoading] = useState(false);
    const [aiMode, setAiMode] = useState<'chat' | 'sentiment' | 'audit' | 'predict'>('chat');
    const [aiQuery, setAiQuery] = useState('');

    const advancedAssets = useMemo(() => generateAdvancedCryptoAssets(cryptoAssets), [cryptoAssets]);

    useEffect(() => {
        const interval = setInterval(() => {
            setGasPrices(prev => ({
                standard: Math.floor(prev.standard + (Math.random() - 0.5) * 5),
                fast: Math.floor(prev.fast + (Math.random() - 0.5) * 5),
                rapid: Math.floor(prev.rapid + (Math.random() - 0.5) * 5),
            }));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleAiSubmit = async () => {
        setIsAiLoading(true);
        setAiResponse(null);
        let result = "";
        try {
            switch (aiMode) {
                case 'sentiment': result = await getMarketSentimentAnalysis('ETH'); break;
                case 'predict': result = await getPricePredictionAnalysis('BTC', '7 days'); break;
                case 'audit': result = await getContractAuditAnalysis('0x71C...76F'); break;
                default: result = await askGemini(aiQuery); break;
            }
            setAiResponse(result);
        } catch (e) {
            setAiResponse("Failed to connect to AI service.");
        } finally {
            setIsAiLoading(false);
        }
    };

    const renderDashboard = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card title="Portfolio Value" className="lg:col-span-2">
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={historicalData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                <XAxis dataKey="timestamp" hide />
                                <YAxis hide domain={['dataMin', 'dataMax']} />
                                <RechartsTooltip 
                                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                                    formatter={(v: number) => [formatCurrency(v), 'Value']}
                                />
                                <Area type="monotone" dataKey="value" stroke="#06b6d4" fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
                <Card title="Quick Actions">
                    <div className="space-y-4">
                        <button onClick={() => setActiveTab('DeFi')} className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-700/50 rounded-xl transition-colors border border-slate-700/50">
                            <div className="flex items-center space-x-3">
                                <SwapIcon className="w-5 h-5 text-cyan-400" />
                                <span className="font-semibold">Swap Tokens</span>
                            </div>
                            <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" /></svg>
                        </button>
                        <button onClick={() => setActiveTab('Bridge')} className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-700/50 rounded-xl transition-colors border border-slate-700/50">
                            <div className="flex items-center space-x-3">
                                <BridgeIcon className="w-5 h-5 text-indigo-400" />
                                <span className="font-semibold">Cross-chain Bridge</span>
                            </div>
                            <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </Card>
            </div>

            <Card title="Assets">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase text-slate-500 border-b border-slate-800">
                            <tr>
                                <th className="px-4 py-4">Asset</th>
                                <th className="px-4 py-4">Price</th>
                                <th className="px-4 py-4">Balance</th>
                                <th className="px-4 py-4">Value</th>
                                <th className="px-4 py-4 text-right">Trend</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {advancedAssets.map(asset => (
                                <tr key={asset.ticker} className="hover:bg-slate-800/20 transition-colors group">
                                    <td className="px-4 py-4 flex items-center space-x-3">
                                        <img src={asset.logoUrl} className="w-8 h-8 rounded-full bg-slate-700" alt={asset.ticker} />
                                        <div>
                                            <p className="font-bold text-slate-100">{asset.name}</p>
                                            <p className="text-xs text-slate-500 font-mono">{asset.ticker}</p>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 font-medium text-slate-200">{formatCurrency(asset.price)}</td>
                                    <td className="px-4 py-4 text-slate-300">{asset.amount.toFixed(4)}</td>
                                    <td className="px-4 py-4 font-bold text-slate-100">{formatCurrency(asset.value)}</td>
                                    <td className="px-4 py-4 text-right">
                                        <div className="inline-block">
                                            <AssetSparkline data={asset.sparkline} color={asset.change24h > 0 ? '#10b981' : '#f43f5e'} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );

    const renderAiAssistant = () => (
        <div className="space-y-6 max-w-4xl mx-auto">
            <Card title="AI Financial Oracle" icon={<AIIcon className="w-5 h-5 text-indigo-400" />}>
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {(['chat', 'sentiment', 'audit', 'predict'] as const).map(m => (
                            <button 
                                key={m}
                                onClick={() => setAiMode(m)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${aiMode === m ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                            >
                                {m.toUpperCase()}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <textarea 
                            value={aiQuery}
                            onChange={(e) => setAiQuery(e.target.value)}
                            placeholder={aiMode === 'chat' ? "Ask anything about Web3..." : `Analyzing ${aiMode} mode...`}
                            className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-2xl p-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
                        />
                        <button 
                            onClick={handleAiSubmit}
                            disabled={isAiLoading || (aiMode === 'chat' && !aiQuery)}
                            className="absolute bottom-4 right-4 bg-indigo-600 hover:bg-indigo-700 text-white p-2 px-6 rounded-xl font-bold disabled:opacity-50 transition-all flex items-center space-x-2"
                        >
                            {isAiLoading ? <span className="animate-pulse">Thinking...</span> : <span>Query AI</span>}
                        </button>
                    </div>
                    {aiResponse && (
                        <div className="mt-6 p-6 bg-slate-900/80 rounded-2xl border border-slate-700/50">
                            <h4 className="text-xs font-black uppercase text-indigo-400 tracking-widest mb-4">Nexus Insights</h4>
                            <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                                {aiResponse}
                            </div>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">Welcome, Nexus User</h2>
                    <p className="text-slate-400">Total Portfolio: <span className="text-cyan-400 font-bold">{formatCurrency(historicalData[historicalData.length-1].value)}</span></p>
                </div>
                <div className="flex items-center space-x-4">
                    <GasTracker prices={gasPrices} />
                    {walletInfo ? (
                        <div className="bg-slate-800/80 p-2 px-4 rounded-xl border border-slate-700 flex flex-col items-end">
                            <span className="text-[10px] uppercase font-black text-emerald-400">Connected</span>
                            <span className="font-mono text-xs">{shortenAddress(walletInfo.address)}</span>
                        </div>
                    ) : (
                        <button onClick={connectWallet} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-xl transition-all shadow-lg shadow-indigo-600/20">
                            Connect Wallet
                        </button>
                    )}
                </div>
            </div>

            <nav className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
                {(['Dashboard', 'DeFi', 'NFTs', 'Governance', 'Bridge', 'Dapps', 'AI Assistant'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${activeTab === tab ? 'bg-white text-slate-900 border-white' : 'text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'}`}
                    >
                        {tab}
                    </button>
                ))}
            </nav>

            <div className="min-h-[500px]">
                {activeTab === 'Dashboard' && renderDashboard()}
                {activeTab === 'AI Assistant' && renderAiAssistant()}
                {activeTab !== 'Dashboard' && activeTab !== 'AI Assistant' && (
                    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-slate-600">
                             <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-200">{activeTab} is currently in Beta</h3>
                            <p className="text-slate-500 max-w-sm">This feature is being fine-tuned for the decentralized mainnet. Check back soon for the full experience.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CryptoView;
