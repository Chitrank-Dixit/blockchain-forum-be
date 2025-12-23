import axios from 'axios';
import { env } from '../config/env.ts';

export const uploadToIPFS = async (content: string): Promise<string> => {
  const data = JSON.stringify({
    content,
    timestamp: Date.now(),
    version: 1
  });
  
  const response = await axios.post(
    'https://api.pinata.cloud/pinning/pinJSONToIPFS',
    JSON.parse(data),
    {
      headers: {
        'Authorization': `Bearer ${env.PINATA_API_KEY}`,
      }
    }
  );
  
  return response.data.IpfsHash;
};

export const fetchFromIPFS = async (hash: string): Promise<string> => {
  const response = await axios.get(
    `https://gateway.pinata.cloud/ipfs/${hash}`
  );
  
  return response.data.content;
};
