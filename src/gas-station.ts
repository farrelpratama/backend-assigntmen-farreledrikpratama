import { publicClient, gasStationWallet } from './client';
import { DEPOSIT_ADDRESS } from './config';
import { Address, parseEther } from 'viem';

const THRESHOLD = parseEther('0.005');
const TOP_UP_AMOUNT = parseEther('0.02');

async function sponsorGas() {
  const balance = await publicClient.getBalance({
    address: DEPOSIT_ADDRESS as Address,
  });
  
  console.log('Deposit ETH balance:', balance.toString());

  if (balance < THRESHOLD) {
    console.log('Balance low, sending gas...');

    const txHash = await gasStationWallet.sendTransaction({
      to: DEPOSIT_ADDRESS as Address,
      value: TOP_UP_AMOUNT,
    });

    console.log('Gas sponsored TX:', txHash);
  } else {
    console.log('Gas balance sufficient');
  }
}

setInterval(async () => {
  try {
    await sponsorGas();
  } catch (err) {
    console.error('Gas station error:', err);
  }
}, 15000);

