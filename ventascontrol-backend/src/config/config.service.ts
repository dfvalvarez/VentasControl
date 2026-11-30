import { Injectable, Logger } from '@nestjs/common';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import { ConfigKey } from './config.key';

@Injectable()
export class ConfigService {
  private readonly envConfig: { [key: string]: string };
  private readonly logger = new Logger(ConfigService.name);

  constructor() {
    const env = process.env.NODE_ENV || 'development';
    const isDevelopmentEnv = env !== 'production';

    const envFilePath = isDevelopmentEnv
      ? `${__dirname}/../../../.env.development`
      : `${__dirname}/../../../.env.production`;

    if (fs.existsSync(envFilePath)) {
      this.envConfig = dotenv.parse(fs.readFileSync(envFilePath));
    } else {
      this.logger.error(`No se encontro el archivo de variables de entorno: ${envFilePath}`);
      process.exit(0);
    }
  }

  get(key: ConfigKey): string {
    return this.envConfig[key];
  }
}
