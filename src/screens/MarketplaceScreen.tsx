import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MarketplaceScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>NFT Marketplace</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.placeholder}>NFT Marketplace coming soon...</Text>
                <Text style={styles.description}>
                    Buy and sell radio content NFTs
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    header: { backgroundColor: '#007AFF', padding: 20, alignItems: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', color: 'white' },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    placeholder: { fontSize: 18, color: '#333', marginBottom: 10 },
    description: { fontSize: 14, color: '#666' },
});
