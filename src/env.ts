const REQUIRED_ENV = ['AskBot_TOKEN', 'OPENAI_API_KEY'] as const;

type RequiredEnvKey = (typeof REQUIRED_ENV)[number];

export type RuntimeEnv = Record<RequiredEnvKey, string>;

function empty(value: string | undefined): boolean {
    return !value || value.trim().length === 0;
}

export function loadEnv(): RuntimeEnv {
    const missing = REQUIRED_ENV.filter((key) => empty(process.env[key]));

    if (missing.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missing.join(', ')}. ` +
                'Create a .env file from .env.example and retry.'
        );
    }

    return {
        AskBot_TOKEN: process.env.AskBot_TOKEN as string,
        OPENAI_API_KEY: process.env.OPENAI_API_KEY as string,
    };
}
