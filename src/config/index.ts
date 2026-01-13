// WalletConnect and Web3 Configuration
export const WALLETCONNECT_PROJECT_ID = 'YOUR_PROJECT_ID_HERE'; // Get from https://cloud.walletconnect.com

// Blockchain Networks
export const NETWORKS = {
    BASE: {
        chainId: 8453,
        name: 'Base',
        rpcUrl: 'https://mainnet.base.org',
        explorer: 'https://basescan.org',
    },
    BASE_SEPOLIA: {
        chainId: 84532,
        name: 'Base Sepolia',
        rpcUrl: 'https://sepolia.base.org',
        explorer: 'https://sepolia.basescan.org',
    },
};

// Solana Configuration
export const SOLANA_NETWORK = 'mainnet-beta'; // or 'devnet' for testing
export const SOLANA_RPC_URL = 'https://api.mainnet-beta.solana.com';

// API Endpoints (from web3radioV2 backend)
export const API_BASE_URL = __DEV__
    ? 'http://localhost:3000'
    : 'https://your-production-api.com';

// Smart Contract Addresses (from web3radioV2)
export const CONTRACTS = {
    W3R_TOKEN: '0xYourContractAddress', // Replace with actual address
    NFT_MARKETPLACE: '0xYourMarketplaceAddress',
};

// App Configuration
export const APP_CONFIG = {
    name: 'Web3 Radio',
    version: '1.0.0',
    defaultStreamUrl: 'https://your-radio-stream-url.com',
};
