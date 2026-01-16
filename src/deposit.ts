import {myWallet} from './client';
import {mockTokenABI} from './abi';
import { MOCK_IDRX_ADDRESS, DEPOSIT_ADDRESS } from './config';
import {Address} from 'viem';

async function deposit(){
    const depositAmount = 1_000n * 10n ** 18n; // 1,000 

    const txHash = await myWallet.writeContract({
        address: MOCK_IDRX_ADDRESS as Address,
        abi: mockTokenABI,
        functionName: 'transfer',
        args: [DEPOSIT_ADDRESS as Address, depositAmount],
    });

    console.log('Deposit TX:', txHash);
}

deposit().catch(console.error);