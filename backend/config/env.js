const path = require('path');
const dotenv = require('dotenv');
const { z } = require('zod');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().max(65535).default(5000),
  MONGO_URI: z.string().min(1, 'MONGO_URI is required'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters'),
  JWT_REFRESH_SECRET: z.string().min(32, 'JWT_REFRESH_SECRET must be at least 32 characters'),
  ACCESS_TOKEN_EXPIRES_IN: z.string().default('15m'),
  REFRESH_TOKEN_EXPIRES_IN: z.string().default('30d'),
  CLIENT_URL: z.string().default('http://localhost:5173'),
  OPENWEATHER_API_KEY: z.string().optional().default(''),
  AI_SERVICE_URL: z.string().url().optional().default('http://127.0.0.1:8000'),
  ANTHROPIC_API_KEY: z.string().optional().default(''),
  IOT_API_KEY: z.string().optional().default(''),
  UPLOAD_DIR: z.string().default('uploads'),
  MAX_UPLOAD_BYTES: z.coerce.number().int().positive().default(5 * 1024 * 1024)
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  const details = parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ');
  throw new Error(`Invalid environment configuration: ${details}`);
}

const env = parsed.data;
env.clientOrigins = env.CLIENT_URL.split(',').map((origin) => origin.trim()).filter(Boolean);
env.uploadPath = path.resolve(process.cwd(), 'backend', env.UPLOAD_DIR);

module.exports = env;
