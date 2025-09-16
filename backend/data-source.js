const { DataSource } = require('typeorm');
const path = require('path');

require('dotenv').config({ path: '.env.dev'});

// use this for CLI commands only
const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: +(process.env.DATABASE_PORT || 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.POSTGRES_DB,
  entities: [path.join(__dirname, '/../dist/**/*.entity.js')],
  migrations: [path.join(__dirname, '/dist/migrations/*.js')],
  migrationsRun: true,
});

module.exports = { AppDataSource };