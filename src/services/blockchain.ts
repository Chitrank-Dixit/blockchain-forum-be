import { ethers } from 'ethers';
import { provider } from '../config/providers.ts';
import { getNetwork } from '../config/contracts.ts';
import { DemocraticForum } from '../../types/ethers-contracts';
import DemocraticForumAbi from '../../contracts/out/DemocraticForum.sol/DemocraticForum.json';

const network = getNetwork();

const getContract = (contractName: 'DemocraticForum') => {
  if (contractName === 'DemocraticForum') {
    return new ethers.Contract(network.contractAddress, DemocraticForumAbi.abi, provider) as unknown as DemocraticForum;
  }
  throw new Error(`Contract ${contractName} not found`);
};

export const voteOnPost = async (
  postId: string,
  direction: 1 | -1,
  voter: string
): Promise<string> => {
  const contract = getContract('DemocraticForum');
  const tx = await contract.voteOnPost(postId, direction > 0);
  const receipt = await tx.wait();
  return receipt.transactionHash;
};

export const createPost = async (
  title: string,
  ipfsHash: string,
  author: string
): Promise<number> => {
  const contract = getContract('DemocraticForum');
  const tx = await contract.createPost(title, ipfsHash);
  const receipt = await tx.wait();
  
  const event = receipt.logs.find(log => log.eventName === 'PostCreated');
  return parseInt(event.args.postId);
};
