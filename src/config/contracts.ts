import { env } from './env.ts';

export const NETWORKS = {
  '11155111': {
    name: 'Sepolia Testnet',
    rpcUrl: 'https://sepolia.infura.io/v3/YOUR_KEY',
    contractAddress: env.CONTRACT_ADDRESS,
    blockExplorer: 'https://sepolia.etherscan.io',
  },
  '1': {
    name: 'Ethereum Mainnet',
    rpcUrl: 'https://mainnet.infura.io/v3/YOUR_KEY',
    contractAddress: env.CONTRACT_ADDRESS,
    blockExplorer: 'https://etherscan.io',
  },
};

export const getNetwork = () => {
  const network = NETWORKS[env.NETWORK_ID];
  if (!network) {
    throw new Error(`Network with id ${env.NETWORK_ID} not found`);
  }
  return network;
};
