import { DataSource } from 'typeorm';
import * as path from 'path';
import 'dotenv/config';

console.log(process.env.DB_NAME);

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false,
  entities: [
    path.resolve(__dirname, '../../modules/**/entities/*.entity.{ts,js}'),
  ],
  migrations: [path.resolve(__dirname, '../migrations/*{.ts,.js}')],
  ssl: false,
});
