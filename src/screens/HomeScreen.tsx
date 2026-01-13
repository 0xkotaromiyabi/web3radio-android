import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.title}>Web3 Radio</Text>
                    <Text style={styles.subtitle}>Decentralized Broadcasting</Text>
                </View>

                <View style={styles.content}>
                    <Text style={styles.welcomeText}>
                        Welcome to Web3 Radio - Your decentralized radio platform powered by
                        blockchain technology.
                    </Text>

                    <View style={styles.featuresContainer}>
                        <FeatureCard
                            title="🎵 Live Streaming"
                            description="Listen to decentralized radio stations"
                        />
                        <FeatureCard
                            title="🪙 Web3 Integration"
                            description="Connect your wallet and interact with blockchain"
                        />
                        <FeatureCard
                            title="🎨 NFT Marketplace"
                            description="Buy and sell radio content NFTs"
                        />
                        <FeatureCard
                            title="📰 News & Events"
                            description="Stay updated with crypto and Web3 news"
                        />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
    return (
        <View style={styles.featureCard}>
            <Text style={styles.featureTitle}>{title}</Text>
            <Text style={styles.featureDescription}>{description}</Text>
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
        padding: 30,
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.9)',
    },
    content: {
        padding: 20,
    },
    welcomeText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#333',
        marginBottom: 30,
        textAlign: 'center',
    },
    featuresContainer: {
        gap: 15,
    },
    featureCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    featureTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    featureDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
});
