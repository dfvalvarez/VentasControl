import 'dotenv/config';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import { DataSource } from 'typeorm';

const env = process.env.NODE_ENV || 'development';
const envFilePath = env === 'production' ? '.env.production' : '.env.development';

if (fs.existsSync(envFilePath)) {
  const envConfig = dotenv.parse(fs.readFileSync(envFilePath));
  for (const key in envConfig) {
    process.env[key] = envConfig[key];
  }
}

export default new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: ['src/modules/**/entities/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
});
