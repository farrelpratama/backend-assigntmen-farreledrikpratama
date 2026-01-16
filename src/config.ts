import dotenv from 'dotenv';

dotenv.config();

const PRIVATE_KEY_MY_WALLET = process.env.PRIVATE_KEY_MY_WALLET;
const MOCK_IDRX_ADDRESS = process.env.MOCK_IDRX_ADDRESS;
const DEPOSIT_ADDRESS = process.env.DEPOSIT_ADDRESS;
const MY_WALLET_ADDRESS = process.env.MY_WALLET_ADDRESS;
const PRIVATE_KEY_DEPOSIT_ADDRESS = process.env.PRIVATE_KEY_DEPOSIT_ADDRESS;
const MOCK_SWAP_ADDRESS = process.env.MOCK_SWAP_ADDRESS;
const PRIVATE_KEY_GAS_STATION_ADDRESS = process.env.PRIVATE_KEY_GAS_STATION_ADDRESS;

if (!PRIVATE_KEY_MY_WALLET) {
  throw new Error('PRIVATE_KEY_MY_WALLET is required');
}

if (!MOCK_IDRX_ADDRESS) {
  throw new Error('MOCK_IDRX_ADDRESS is required');
}

if (!DEPOSIT_ADDRESS) {
  throw new Error('DEPOSIT_ADDRESS is required');
}

if (!MY_WALLET_ADDRESS) {
  throw new Error('MY_WALLET_ADDRESS is required');
}

if (!PRIVATE_KEY_DEPOSIT_ADDRESS) {
  throw new Error('PRIVATE_KEY_DEPOSIT_ADDRESS is required');
}

if (!MOCK_SWAP_ADDRESS) {
    throw new Error('MOCK_SWAP_ADDRESS is required');
}

if (!PRIVATE_KEY_GAS_STATION_ADDRESS) {
    throw new Error('PRIVATE_KEY_GAS_STATION_ADDRESS is required');
}

export {
  PRIVATE_KEY_MY_WALLET,
  MOCK_IDRX_ADDRESS,
  DEPOSIT_ADDRESS,
  MY_WALLET_ADDRESS,
  PRIVATE_KEY_DEPOSIT_ADDRESS,
  MOCK_SWAP_ADDRESS,
  PRIVATE_KEY_GAS_STATION_ADDRESS
};
