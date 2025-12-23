export interface Comment {
  id: number;
  postId: number;
  parentCommentId?: number;
  author: string;
  content: string;
  votesFor: number;
  votesAgainst: number;
  createdAt: Date;
  updatedAt: Date;
}
