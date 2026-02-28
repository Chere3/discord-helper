import { loadEnv } from './env';
import { AskBot } from './modules/client';

// Validate env first for fail-fast startup diagnostics.
loadEnv();

// Creates a new client instance and starts internal processes.
const client = new AskBot({ prefix: 'g!', developers: ['852588734104469535'] });
await client.init().catch(console.error);
