export interface User {
    address: string;
    balance: string;
    chainId: number;
}

export interface RadioStation {
    id: string;
    name: string;
    streamUrl: string;
    description?: string;
    imageUrl?: string;
    genre?: string;
}

export interface NFT {
    id: string;
    tokenId: string;
    name: string;
    description: string;
    imageUrl: string;
    owner: string;
    price?: string;
    metadata?: any;
}

export interface Article {
    id: string;
    title: string;
    content: string;
    author: string;
    createdAt: string;
    imageUrl?: string;
    nftTokenId?: string;
}

export interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    location?: string;
    imageUrl?: string;
}

export type RootStackParamList = {
    Home: undefined;
    Dashboard: undefined;
    Marketplace: undefined;
    News: undefined;
    Events: undefined;
    Stations: undefined;
    Premium: undefined;
    ArticleDetail: { articleId: string };
    NFTDetail: { nftId: string };
};
