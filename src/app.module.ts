import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { CompaniesModule } from './companies/companies.module';
import { JobsModule } from './jobs/jobs.module';
import { mongooseConfig } from './config/database.config';
import { AppController } from './app.controller';


@Module({
  imports: [
    
    ConfigModule.forRoot({ isGlobal: true }),

    MongooseModule.forRootAsync({useFactory: mongooseConfig}),

    AuthModule,
    CompaniesModule,
    JobsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
