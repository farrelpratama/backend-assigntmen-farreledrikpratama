import {myWallet} from './client';
import {mockTokenABI} from './abi';
import { MOCK_IDRX_ADDRESS, MY_WALLET_ADDRESS } from './config';
import {Address} from "viem";

async function mint(){
    const amount  = 100_000_000n * 10n ** 18n; // 100 million tokens with 18 decimals

    const txHash = await myWallet.writeContract({
        address: MOCK_IDRX_ADDRESS as Address,
        abi: mockTokenABI,
        functionName: 'mint',
        args: [MY_WALLET_ADDRESS as Address, amount],
    });

    console.log('Mint TX:', txHash);
}

mint().catch(console.error);