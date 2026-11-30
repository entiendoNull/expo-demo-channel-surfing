import express from 'express';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const app = express();
const run = promisify(execFile);
const token = process.env.PREVIEWS_API_TOKEN;
const pageSize = 25;
const projectDir = fileURLToPath(new URL('../mobile', import.meta.url));

async function listChannels() {
  const channels = [];

  for (let offset = 0; ; offset += pageSize) {
    const { stdout } = await run(
      'eas',
      ['channel:list', '--json', '--limit', String(pageSize), '--offset', String(offset)],
      { cwd: projectDir },
    );

    const { currentPage } = JSON.parse(stdout);
    channels.push(...currentPage);

    if (currentPage.length < pageSize) {
      return channels;
    }
  }
}

app.get('/previews', async (req, res) => {
  if (!token || req.get('authorization') !== `Bearer ${token}`) {
    return res.sendStatus(401);
  }

  res.json(await listChannels());
});

app.listen(3000);
