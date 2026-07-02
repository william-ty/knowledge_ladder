import { readLadder } from '../ladderStore.js';
import { sendJson, sendError } from '../config.js';

export async function handleLadder(req, res) {
  if (req.method !== 'GET') {
    sendError(res, 405, 'Method not allowed');
    return;
  }
  try {
    const data = await readLadder();
    sendJson(res, 200, data);
  } catch (err) {
    sendError(res, 500, err.message);
  }
}
