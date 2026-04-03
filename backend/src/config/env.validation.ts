import * as Joi from 'joi';

export function validate(config: Record<string, unknown>) {
  const schema = Joi.object({
    NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
    PORT: Joi.number().default(3000),
    DATABASE_URL: Joi.string().required(),
    JWT_SECRET: Joi.string().min(32).required(),
    JWT_EXPIRES_IN: Joi.string().default('7d'),
    REDIS_HOST: Joi.string().default('localhost'),
    REDIS_PORT: Joi.number().default(6379),
    TELEGRAM_BOT_TOKEN: Joi.string().optional(),
    SMS_PROVIDER: Joi.string().valid('eskiz', 'ucell', 'mock').default('mock'),
    ESKIZ_EMAIL: Joi.string().email().optional(),
    ESKIZ_PASSWORD: Joi.string().optional(),
    FACE_SERVICE_URL: Joi.string().default('http://localhost:8000'),
    FRONTEND_URL: Joi.string().default('http://localhost:3001'),
  });

  const { error, value } = schema.validate(config, { allowUnknown: true });
  if (error) throw new Error(`Config validation error: ${error.message}`);
  return value;
}
