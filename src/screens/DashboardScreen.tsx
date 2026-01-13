import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WalletService from '../services/WalletService';

export default function DashboardScreen() {
    const [isConnected, setIsConnected] = useState(false);
    const [address, setAddress] = useState<string>('');
    const [balance, setBalance] = useState<string>('0.0');

    const handleConnectWallet = async () => {
        try {
            const result = await WalletService.connectWallet();
            setAddress(result.address);
            setIsConnected(true);

            // Get balance
            const bal = await WalletService.getBalance(result.address);
            setBalance(bal);
        } catch (error) {
            console.error('Failed to connect wallet:', error);
        }
    };

    const handleDisconnect = () => {
        WalletService.disconnect();
        setIsConnected(false);
        setAddress('');
        setBalance('0.0');
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.title}>Dashboard</Text>
                </View>

                <View style={styles.content}>
                    {!isConnected ? (
                        <View style={styles.connectSection}>
                            <Text style={styles.connectTitle}>Connect Your Wallet</Text>
                            <Text style={styles.connectDescription}>
                                Connect your Web3 wallet to access all features
                            </Text>
                            <TouchableOpacity
                                style={styles.connectButton}
                                onPress={handleConnectWallet}>
                                <Text style={styles.connectButtonText}>Connect Wallet</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.walletSection}>
                            <View style={styles.walletInfo}>
                                <Text style={styles.label}>Connected Address:</Text>
                                <Text style={styles.address}>
                                    {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Not connected'}
                                </Text>

                                <Text style={styles.label}>Balance:</Text>
                                <Text style={styles.balance}>{balance} ETH</Text>
                            </View>

                            <TouchableOpacity
                                style={styles.disconnectButton}
                                onPress={handleDisconnect}>
                                <Text style={styles.disconnectButtonText}>Disconnect</Text>
                            </TouchableOpacity>

                            <View style={styles.statsContainer}>
                                <StatCard title="Your NFTs" value="0" />
                                <StatCard title="Total Earned" value="0 W3R" />
                            </View>
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

function StatCard({ title, value }: { title: string; value: string }) {
    return (
        <View style={styles.statCard}>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statTitle}>{title}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollContent: {
        flexGrow: 1,
    },
    header: {
        backgroundColor: '#007AFF',
        padding: 20,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
    content: {
        padding: 20,
    },
    connectSection: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 30,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    connectTitle: {
        fontSize: 22,
        fontWeight: '600',
        color: '#333',
        marginBottom: 10,
    },
    connectDescription: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 25,
    },
    connectButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
    },
    connectButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    walletSection: {
        gap: 20,
    },
    walletInfo: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    label: {
        fontSize: 12,
        color: '#999',
        marginTop: 15,
        marginBottom: 5,
    },
    address: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    balance: {
        fontSize: 28,
        color: '#007AFF',
        fontWeight: 'bold',
    },
    disconnectButton: {
        backgroundColor: '#FF3B30',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    disconnectButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    statsContainer: {
        flexDirection: 'row',
        gap: 15,
    },
    statCard: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#007AFF',
        marginBottom: 5,
    },
    statTitle: {
        fontSize: 12,
        color: '#666',
    },
});
