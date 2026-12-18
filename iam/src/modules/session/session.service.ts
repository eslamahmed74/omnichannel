import { Injectable } from '@nestjs/common';
import { CreateSessionDto } from './dto/create-session.dto.js';
import { UpdateSessionDto } from './dto/update-session.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Session } from './entities/session.entity.js';
import { Repository } from 'typeorm';
import { SessionStore } from '../auth/types/type.js';

@Injectable()
export class SessionService extends SessionStore {
  constructor(
    @InjectRepository(Session) private readonly repo: Repository<Session>,
  ) {
    super()
  }

  findById(id: string): Promise<{
    id: string;
    userId: string;
    familyId: string;
    tokenHash: string;
    revokedAt: Date | null;
    expiresAt: Date;
  }> {
    throw new Error('Method not implemented.');
  }

  async create(createSessionDto: CreateSessionDto) {
    const session = this.repo.create(createSessionDto);
    return this.repo.save(session);
  }

  findAll() {
    return `This action returns all session`;
  }

  findOne(id: number) {
    return `This action returns a #${id} session`;
  }

  update(id: number, updateSessionDto: UpdateSessionDto) {
    return `This action updates a #${id} session`;
  }

  remove(id: number) {
    return `This action removes a #${id} session`;
  }
}
