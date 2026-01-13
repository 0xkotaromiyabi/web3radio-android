import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AudioStreamService from '../services/AudioStreamService';
import { RadioStation } from '../types';

// Sample stations data
const SAMPLE_STATIONS: RadioStation[] = [
    {
        id: '1',
        name: 'Web3 Radio Main',
        streamUrl: 'https://stream.example.com/main',
        description: 'Main Web3 Radio channel',
        genre: 'Electronic',
    },
    {
        id: '2',
        name: 'Crypto Beats',
        streamUrl: 'https://stream.example.com/crypto',
        description: 'Electronic music for crypto enthusiasts',
        genre: 'Electronic',
    },
    {
        id: '3',
        name: 'Blockchain FM',
        streamUrl: 'https://stream.example.com/blockchain',
        description: 'All about blockchain technology',
        genre: 'Talk',
    },
];

export default function StationsScreen() {
    const [currentStation, setCurrentStation] = useState<RadioStation | null>(
        null,
    );
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlay = async (station: RadioStation) => {
        try {
            await AudioStreamService.play(station);
            setCurrentStation(station);
            setIsPlaying(true);
        } catch (error) {
            console.error('Failed to play station:', error);
        }
    };

    const handleStop = () => {
        AudioStreamService.stop();
        setCurrentStation(null);
        setIsPlaying(false);
    };

    const renderStation = ({ item }: { item: RadioStation }) => {
        const isCurrentStation = currentStation?.id === item.id;

        return (
            <TouchableOpacity
                style={[
                    styles.stationCard,
                    isCurrentStation && styles.stationCardActive,
                ]}
                onPress={() => handlePlay(item)}>
                <View style={styles.stationInfo}>
                    <Text style={styles.stationName}>{item.name}</Text>
                    <Text style={styles.stationDescription}>{item.description}</Text>
                    <Text style={styles.stationGenre}>Genre: {item.genre}</Text>
                </View>
                <View style={styles.stationActions}>
                    {isCurrentStation && isPlaying ? (
                        <Text style={styles.playingIndicator}>▶ Playing</Text>
                    ) : (
                        <Text style={styles.playButton}>Play</Text>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Radio Stations</Text>
            </View>

            <FlatList
                data={SAMPLE_STATIONS}
                renderItem={renderStation}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
            />

            {currentStation && (
                <View style={styles.playerBar}>
                    <View style={styles.playerInfo}>
                        <Text style={styles.nowPlaying}>Now Playing:</Text>
                        <Text style={styles.playerStationName}>{currentStation.name}</Text>
                    </View>
                    <TouchableOpacity style={styles.stopButton} onPress={handleStop}>
                        <Text style={styles.stopButtonText}>Stop</Text>
                    </TouchableOpacity>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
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
    listContent: {
        padding: 15,
        paddingBottom: 100,
    },
    stationCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 15,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    stationCardActive: {
        borderColor: '#007AFF',
        borderWidth: 2,
    },
    stationInfo: {
        flex: 1,
    },
    stationName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    stationDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    stationGenre: {
        fontSize: 12,
        color: '#999',
    },
    stationActions: {
        marginLeft: 10,
    },
    playButton: {
        fontSize: 16,
        color: '#007AFF',
        fontWeight: '600',
    },
    playingIndicator: {
        fontSize: 14,
        color: '#00C853',
        fontWeight: '600',
    },
    playerBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#1a1a1a',
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    playerInfo: {
        flex: 1,
    },
    nowPlaying: {
        fontSize: 12,
        color: '#999',
        marginBottom: 2,
    },
    playerStationName: {
        fontSize: 16,
        color: 'white',
        fontWeight: '600',
    },
    stopButton: {
        backgroundColor: '#FF3B30',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    stopButtonText: {
        color: 'white',
        fontWeight: '600',
    },
});
