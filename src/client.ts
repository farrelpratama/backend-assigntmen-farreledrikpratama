import { createPublicClient, createWalletClient, http } from "viem";
import {baseSepolia} from 'viem/chains';
import { privateKeyToAccount } from "viem/accounts";
import {
    PRIVATE_KEY_MY_WALLET,
    PRIVATE_KEY_DEPOSIT_ADDRESS,
    PRIVATE_KEY_GAS_STATION_ADDRESS,
} from './config';

// const URL = 'https://sepolia.base.org';
export const publicClient = createPublicClient({
    chain: baseSepolia,
    transport: http('https://sepolia.base.org'),
});

// My Wallet
export const myWallet = createWalletClient({
    chain: baseSepolia,
    transport: http('https://sepolia.base.org'),
    account: privateKeyToAccount(`0x${PRIVATE_KEY_MY_WALLET}`),
});

// Deposit address
export const depositWallet = createWalletClient({
    chain: baseSepolia,
    transport: http('https://sepolia.base.org'),
    account: privateKeyToAccount(`0x${PRIVATE_KEY_DEPOSIT_ADDRESS}`),
});

// Gas station
export const gasStationWallet = createWalletClient({
    chain: baseSepolia,
    transport: http('https://sepolia.base.org'),
    account: privateKeyToAccount(`0x${PRIVATE_KEY_GAS_STATION_ADDRESS}`),
});