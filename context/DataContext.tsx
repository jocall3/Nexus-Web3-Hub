
import React, { createContext, useState, useEffect, useCallback } from 'react';
import { CryptoAsset, NFTAsset } from '../types';

interface VirtualCard {
    cardNumber: string;
    holderName: string;
    expiry: string;
    cvv: string;
}

interface WalletInfo {
    address: string;
    balance: number;
}

interface DataContextType {
    cryptoAssets: CryptoAsset[];
    nftAssets: NFTAsset[];
    walletInfo: WalletInfo | null;
    virtualCard: VirtualCard | null;
    connectWallet: () => void;
    issueCard: () => void;
    buyCrypto: (amountUSD: number, asset: string) => void;
    mintNFT: (name: string, imageUrl: string) => void;
}

export const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cryptoAssets, setCryptoAssets] = useState<CryptoAsset[]>([
        { ticker: 'ETH', name: 'Ethereum', amount: 12.5, value: 37500 },
        { ticker: 'BTC', name: 'Bitcoin', amount: 0.45, value: 31500 },
        { ticker: 'SOL', name: 'Solana', amount: 150, value: 22500 },
        { ticker: 'USDC', name: 'USD Coin', amount: 5000, value: 5000 },
        { ticker: 'MATIC', name: 'Polygon', amount: 4500, value: 3150 },
    ]);

    const [nftAssets, setNftAssets] = useState<NFTAsset[]>([
        { id: '1', name: 'CyberPunk #128', imageUrl: 'https://picsum.photos/seed/nft1/400/400', description: 'A unique cyber punk avatar.' },
        { id: '2', name: 'Bored Ape #99', imageUrl: 'https://picsum.photos/seed/nft2/400/400', description: 'Rare bored ape collectible.' },
        { id: '3', name: 'Abstract Pulse', imageUrl: 'https://picsum.photos/seed/nft3/400/400', description: 'Generative art masterpiece.' },
    ]);

    const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
    const [virtualCard, setVirtualCard] = useState<VirtualCard | null>(null);

    const connectWallet = useCallback(() => {
        setWalletInfo({
            address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
            balance: 12.5,
        });
    }, []);

    const issueCard = useCallback(() => {
        setVirtualCard({
            cardNumber: '4242 4242 4242 4242',
            holderName: 'Nexus User',
            expiry: '12/28',
            cvv: '123',
        });
    }, []);

    const buyCrypto = useCallback((amountUSD: number, asset: string) => {
        setCryptoAssets(prev => prev.map(a => 
            a.ticker === asset ? { ...a, amount: a.amount + (amountUSD / 3000), value: a.value + amountUSD } : a
        ));
    }, []);

    const mintNFT = useCallback((name: string, imageUrl: string) => {
        setNftAssets(prev => [
            ...prev,
            { id: Date.now().toString(), name, imageUrl, description: 'Newly minted digital treasure.' }
        ]);
    }, []);

    return (
        <DataContext.Provider value={{
            cryptoAssets,
            nftAssets,
            walletInfo,
            virtualCard,
            connectWallet,
            issueCard,
            buyCrypto,
            mintNFT
        }}>
            {children}
        </DataContext.Provider>
    );
};
