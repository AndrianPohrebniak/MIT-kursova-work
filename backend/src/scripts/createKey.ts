import { createApiKey } from '../lib/apiKeys.js';
import { config } from '../config.js';
import { ERRORS } from '../constants/error.js';
import { openDb } from '../lib/db.js';

const name = process.argv[2];
if (!name) {
  console.error(ERRORS.KEY_NAME_REQUIRED);
  process.exit(1);
}

const db = openDb(config.dbPath);
console.log(createApiKey(db, name));
db.close();
