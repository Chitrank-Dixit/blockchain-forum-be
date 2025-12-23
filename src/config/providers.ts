import { ethers } from 'ethers';
import { getNetwork } from './contracts.ts';

const network = getNetwork();

export const provider = new ethers.JsonRpcProvider(network.rpcUrl);
