import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

const isDocker = process.env.IN_DOCKER === 'true';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: isDocker ? ['.env.docker', '.env'] : ['.env.local', '.env'],
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 5432),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      migrations: [__dirname + '/migrations/{.ts,.js}'],
      migrationsRun: true,
      synchronize: false,
      logging: false
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
