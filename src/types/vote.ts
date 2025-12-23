export interface Vote {
  id: number;
  postId: number;
  voter: string;
  direction: 1 | -1;
  createdAt: Date;
}
