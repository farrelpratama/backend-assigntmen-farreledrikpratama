import { depositWallet } from './client';
import { mockTokenABI, mockSwapABI } from './abi';
import {
  MOCK_IDRX_ADDRESS,
  MOCK_SWAP_ADDRESS,
} from './config';
import { readJson, writeJson } from './utils';
import { Address } from 'viem';

const DATA_FILE = 'data/data.json';

interface DepositRecord {
  txHash: `0x${string}`;
  from: `0x${string}`;
  amount: string;
  processed: boolean;
  swapTxHash: `0x${string}` | null;
}

interface DataSchema {
  lastBlock: number;
  deposits: DepositRecord[];
}

async function processSwaps() {
  const data = await readJson<DataSchema>(DATA_FILE, {
    lastBlock: 0,
    deposits: [],
  });

  for (const deposit of data.deposits) {
    if (deposit.processed) continue;

    const amount = BigInt(deposit.amount);

    console.log('Processing deposit:', deposit.txHash);

    await depositWallet.writeContract({
      address: MOCK_IDRX_ADDRESS as Address,
      abi: mockTokenABI,
      functionName: 'approve',
      args: [MOCK_SWAP_ADDRESS as Address, amount],
    });

    const swapTxHash = await depositWallet.writeContract({
      address: MOCK_SWAP_ADDRESS as Address,
      abi: mockSwapABI,
      functionName: 'swap',
      args: [amount],
    });

    deposit.processed = true;
    deposit.swapTxHash = swapTxHash;

    console.log('Swap success:', swapTxHash);
  }

  await writeJson(DATA_FILE, data);
}

setInterval(async () => {
  try {
    await processSwaps();
  } catch (err) {
    console.error('Swapper error:', err);
  }
}, 7000);
