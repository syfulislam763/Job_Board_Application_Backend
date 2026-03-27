import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { CompaniesModule } from './companies/companies.module';
import { JobsModule } from './jobs/jobs.module';
import { mongooseConfig } from './config/database.config';
import { AppController } from './app.controller';

// We need @nestjs/config — add it to dependencies if missing
// npm install @nestjs/config

@Module({
  imports: [
    // Load .env file automatically
    ConfigModule.forRoot({ isGlobal: true }),

    // Connect to MongoDB
    MongooseModule.forRootAsync({useFactory: mongooseConfig}),

    AuthModule,
    CompaniesModule,
    JobsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
