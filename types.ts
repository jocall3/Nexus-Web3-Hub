
export type TransactionStatus = 'pending' | 'completed' | 'failed';
export type TransactionType = 'buy' | 'sell' | 'send' | 'receive' | 'stake' | 'unstake' | 'swap';
export type BlockchainNetwork = 'Ethereum' | 'Polygon' | 'Solana' | 'Arbitrum' | 'Optimism';

export interface HistoricalDataPoint {
    timestamp: number;
    value: number;
}

export interface CryptoAsset {
    ticker: string;
    name: string;
    amount: number;
    value: number;
}

export interface NFTAsset {
    id: string;
    name: string;
    imageUrl: string;
    description?: string;
}

export interface Transaction {
    id: string;
    type: TransactionType;
    status: TransactionStatus;
    asset: string;
    amount: number;
    valueUSD: number;
    fromAddress?: string;
    toAddress?: string;
    timestamp: number;
    network: BlockchainNetwork;
    txHash: string;
    feeUSD?: number;
    gasUsed?: number;
    gasPriceGwei?: number;
    tokenAddress?: string;
    memo?: string;
}

export interface StakingPool {
    id: string;
    asset: string;
    apy: number;
    totalStaked: number;
    myStake: number;
    logoUrl: string;
    network: BlockchainNetwork;
    description?: string;
    rewardToken?: string;
    lockupPeriodDays?: number;
    risks?: string[];
}

export interface DeFiProtocol {
    id: string;
    name: string;
    tvl: number;
    category: 'DEX' | 'Lending' | 'Liquid Staking' | 'Yield Aggregator' | 'Insurance';
    logoUrl: string;
    description: string;
    url?: string;
    audits?: string[];
    governanceToken?: string;
}

export interface NewsArticle {
    id: string;
    title: string;
    source: string;
    publishedAt: string;
    url: string;
    imageUrl: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    keywords?: string[];
}

export interface GasPrices {
    standard: number;
    fast: number;
    rapid: number;
    baseFee?: number;
    priorityFee?: number;
}

export interface PriceAlert {
    id: string;
    asset: string;
    targetPrice: number;
    condition: 'above' | 'below';
    isActive: boolean;
    createdAt: number;
    triggeredAt?: number;
    triggerValue?: number;
}

export interface AdvancedCryptoAsset extends CryptoAsset {
    price: number;
    change24h: number;
    marketCap: number;
    volume24h: number;
    sparkline: number[];
    logoUrl: string;
    symbol: string;
    ath?: number;
    atl?: number;
    circulatingSupply?: number;
    totalSupply?: number;
    description?: string;
    website?: string;
}

export interface GovernanceProposal {
    id: string;
    title: string;
    description: string;
    proposer: string;
    status: 'active' | 'passed' | 'failed';
    startDate: number;
    endDate: number;
    forVotes: number;
    againstVotes: number;
    abstainVotes: number;
    link: string;
    myVote?: 'for' | 'against' | 'abstain';
}

export interface DappStoreItem {
    id: string;
    name: string;
    category: 'DeFi' | 'Gaming' | 'Social' | 'Utilities' | 'Marketplace';
    description: string;
    logoUrl: string;
    url: string;
    rating: number;
    tvl?: number;
    users24h?: number;
    screenshots?: string[];
}

export interface SmartContractInteraction {
    id: string;
    timestamp: number;
    contractAddress: string;
    functionName: string;
    args: Record<string, any>;
    valueUSD: number;
    txHash: string;
    status: TransactionStatus;
    network: BlockchainNetwork;
}

export interface AdvancedNFTAsset extends NFTAsset {
    tokenStandard: 'ERC-721' | 'ERC-1155';
    collectionName: string;
    contractAddress: string;
    tokenId: string;
    attributes: { trait_type: string; value: string; }[];
    rarityScore?: number;
    ownerAddress: string;
    lastSalePriceUSD?: number;
    marketplaceLink?: string;
    creator?: string;
}
