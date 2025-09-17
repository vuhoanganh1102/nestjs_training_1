import { DataSource, DataSourceOptions } from 'typeorm';

export const locationDataSource: DataSourceOptions = {
  host: 'localhost',
  port: 5432,
  logging: true,
  username: 'root',
  password: 'root',
  type: 'postgres',
  database: 'test_react_query',
  entities: ['dist/src/**/*.entity.js'],
  synchronize: false,
  migrations: ['dist/db/migrations/*.js'],
};

const myDataSource = new DataSource(locationDataSource);

export default myDataSource;
