import { AsyncLocalStorage } from 'node:async_hooks';
import { get, put, BlobPreconditionFailedError } from '@vercel/blob';

const requests = new AsyncLocalStorage();
const key = 'state/learnsphere-v1.json';
export const persistent = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
if (process.env.VERCEL_ENV === 'production' && !persistent) {
  throw new Error('Production requires private Blob storage');
}

// Each concurrent Express request works with its own copy of the data.
export const scopedStore = defaults => new Proxy(defaults, {
  get(target, prop) { return (requests.getStore() ?? target)[prop]; },
  set(target, prop, value) {
    (requests.getStore() ?? target)[prop] = value;
    return true;
  }
});

export const loadState = seed => async (req, res, next) => {
  try {
    // Compression produces a weak ETag that cannot be used for conditional writes.
    const read = () => get(key, {
      access: 'private', useCache: false, headers: { 'Accept-Encoding': 'identity' }
    });
    let file = await read();
    if (!file) {
      // First request only. Concurrent initializers cannot overwrite existing data.
      await put(key, JSON.stringify(seed), {
        access: 'private', allowOverwrite: false, contentType: 'application/json'
      });
      file = await read();
    }
    const state = file ? await new Response(file.stream).json() : null;
    if (!state?.users || !file.blob.etag) throw new Error('Invalid LMS data');
    const before = JSON.stringify(state);
    res.set('Cache-Control', 'private, no-store');
    const send = res.json.bind(res);
    res.json = async body => {
      const after = JSON.stringify(state);
      if (res.statusCode < 400 && after !== before) {
        try {
          await put(key, after, {
            access: 'private', contentType: 'application/json',
            allowOverwrite: true, ifMatch: file.blob.etag
          });
        } catch (err) {
          if (err instanceof BlobPreconditionFailedError) {
            res.status(409);
            return send({ message: 'Data changed. Please retry.' });
          }
          console.error(err.name);
          return sendError(res, send);
        }
      }
      return send(body);
    };
    requests.run(state, next);
  } catch (err) {
    console.error(err.name);
    res.status(503).json({ message: 'Unable to read saved data' });
  }
};

function sendError(res, send) {
  res.status(503);
  return send({ message: 'Unable to save changes. Please retry.' });
}
