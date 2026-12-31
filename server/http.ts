import type { IncomingMessage, ServerResponse } from 'node:http';

/** An error whose message is safe to show to the visitor. */
export class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function readJson(
  req: IncomingMessage,
  maxBytes: number,
  tooLarge = 'Request is too large'
): Promise<Record<string, unknown>> {
  if (!req.headers['content-type']?.startsWith('application/json')) {
    throw new HttpError(415, 'Expected application/json');
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw new HttpError(413, tooLarge);
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {
    // Reported below.
  }
  throw new HttpError(400, 'Invalid JSON');
}

export function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export function visitorAddress(req: IncomingMessage): string {
  const direct = req.socket.remoteAddress ?? '';
  const isLocalProxy = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(direct);
  // A proxy such as Nginx adds the visitor last. Earlier entries can be faked.
  const forwarded = String(req.headers['x-forwarded-for'] ?? '').split(',').pop()?.trim();
  return (isLocalProxy && forwarded) || direct;
}
