import { addComment } from '../../lib/comments/create.js';
import { listComments } from '../../lib/comments/list.js';
import type { Db } from '../../lib/db.js';
import type { Comment } from '../../types/comment.js';
import { loadShow } from '../shows/get.js';

export async function createComment(
  db: Db,
  apiKeyId: number,
  tvmazeId: number,
  text: string,
): Promise<Comment> {
  // A comment can only be left for a show that exists.
  await loadShow(tvmazeId);

  const id = addComment(db, apiKeyId, tvmazeId, text);
  const comment = listComments(db, apiKeyId, tvmazeId).find((item) => item.id === id);
  if (!comment) throw new Error('comment was saved but not found');
  return comment;
}
