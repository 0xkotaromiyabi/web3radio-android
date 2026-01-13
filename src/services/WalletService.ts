import { ethers } from 'ethers';
import { NETWORKS } from '../config';

class WalletService {
    private provider: ethers.providers.JsonRpcProvider | null = null;
    private signer: ethers.Signer | null = null;

    async connectWallet(chainId: number = NETWORKS.BASE.chainId) {
        try {
            // In React Native, we'll use WalletConnect
            // This is a placeholder - actual implementation will use @walletconnect/modal-react-native
            const network = Object.values(NETWORKS).find(n => n.chainId === chainId);
            if (!network) {
                throw new Error('Unsupported network');
            }

            this.provider = new ethers.providers.JsonRpcProvider(network.rpcUrl);

            return {
                address: '', // Will be populated by WalletConnect
                chainId: network.chainId,
            };
        } catch (error) {
            console.error('Failed to connect wallet:', error);
            throw error;
        }
    }

    async getBalance(address: string): Promise<string> {
        if (!this.provider) {
            throw new Error('Provider not initialized');
        }
        const balance = await this.provider.getBalance(address);
        return ethers.utils.formatEther(balance);
    }

    async switchChain(chainId: number) {
        const network = Object.values(NETWORKS).find(n => n.chainId === chainId);
        if (!network) {
            throw new Error('Unsupported network');
        }
        this.provider = new ethers.providers.JsonRpcProvider(network.rpcUrl);
    }

    disconnect() {
        this.provider = null;
        this.signer = null;
    }

    getProvider() {
        return this.provider;
    }

    getSigner() {
        return this.signer;
    }
}

export default new WalletService();
