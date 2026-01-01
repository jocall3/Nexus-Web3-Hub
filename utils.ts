
import { BlockchainNetwork } from './types';

export const formatCurrency = (value: number, decimals = 2) => 
    `$${value.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;

export const shortenAddress = (address: string) => 
    `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;

export const timeAgo = (timestamp: number): string => {
    const seconds = Math.floor((new Date().getTime() - timestamp) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
};

export const getChainInfo = (network: BlockchainNetwork) => {
    const info = {
        Ethereum: { name: 'Ethereum', color: '#627eea' },
        Polygon: { name: 'Polygon', color: '#8247e5' },
        Solana: { name: 'Solana', color: '#9945FF' },
        Arbitrum: { name: 'Arbitrum', color: '#28a0f0' },
        Optimism: { name: 'Optimism', color: '#FF0420' },
    };
    return info[network];
};

export const generateUniqueId = (): string => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

export const getNetworkExplorerUrl = (txHash: string, network: BlockchainNetwork): string => {
    switch (network) {
        case 'Ethereum': return `https://etherscan.io/tx/${txHash}`;
        case 'Polygon': return `https://polygonscan.com/tx/${txHash}`;
        case 'Solana': return `https://solscan.io/tx/${txHash}`;
        case 'Arbitrum': return `https://arbiscan.io/tx/${txHash}`;
        case 'Optimism': return `https://optimistic.etherscan.io/tx/${txHash}`;
        default: return `#`;
    }
};
