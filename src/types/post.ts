export interface Post {
  id: number;
  author: string;
  title: string;
  content: string;
  ipfsHash: string;
  votesFor: number;
  votesAgainst: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}
