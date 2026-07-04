import { readLadder } from '../ladderStore.js';
import { sendJson, sendError, parseUrl } from '../config.js';
import { localizeLadder } from '../i18n.js';

export async function handleLadder(req, res) {
  if (req.method !== 'GET') {
    sendError(res, 405, 'Method not allowed');
    return;
  }
  try {
    const { searchParams } = parseUrl(req.url || '/');
    const lang = searchParams.get('lang') === 'en' ? 'en' : 'fr';
    const data = await readLadder();
    sendJson(res, 200, localizeLadder(data, lang));
  } catch (err) {
    sendError(res, 500, err.message);
  }
}
