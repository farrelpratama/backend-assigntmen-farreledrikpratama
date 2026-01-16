import { publicClient } from './client';
import { MOCK_IDRX_ADDRESS, DEPOSIT_ADDRESS } from './config';
import { readJson, writeJson } from './utils';
import { parseAbiItem, decodeEventLog, Address } from 'viem';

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

const TRANSFER_EVENT = parseAbiItem(
  'event Transfer(address indexed from, address indexed to, uint256 value)'
);

async function watchDeposits() {
  while (true) {
    try {
      const data = await readJson<DataSchema>(DATA_FILE, {
        lastBlock: 0,
        deposits: [],
      });

      const latestBlock = await publicClient.getBlockNumber();
      const fromBlock =
        data.lastBlock === 0
          ? latestBlock - 100n
          : BigInt(data.lastBlock + 1);

      const logs = await publicClient.getLogs({
        address: MOCK_IDRX_ADDRESS as Address,
        event: TRANSFER_EVENT,
        fromBlock,
        toBlock: latestBlock,
      });

      for (const log of logs) {
        const decoded = decodeEventLog({
          abi: [TRANSFER_EVENT],
          data: log.data,
          topics: log.topics,
        });

        const { from, to, value } = decoded.args as {
          from: Address;
          to: Address;
          value: bigint;
        };

        if (to.toLowerCase() === (DEPOSIT_ADDRESS as string).toLowerCase()) {
          data.deposits.push({
            txHash: log.transactionHash!,
            from,
            amount: value.toString(),
            processed: false,
            swapTxHash: null,
          });

          console.log('New deposit detected:', log.transactionHash);
        }
      }

      data.lastBlock = Number(latestBlock);
      await writeJson(DATA_FILE, data);
    } catch (err) {
      console.error('Watcher error:', err);
    }

    await new Promise((r) => setTimeout(r, 7000));
  }
}

watchDeposits();
