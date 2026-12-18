import { Module } from '@nestjs/common';
import { SessionService } from './session.service.js';
import { SessionController } from './session.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Session } from './entities/session.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Session])],
  controllers: [SessionController],
  exports: [SessionService],
  providers: [SessionService],
})
export class SessionModule {}
