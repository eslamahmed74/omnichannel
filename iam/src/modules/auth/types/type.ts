import { CreateSessionDto } from '../../session/dto/create-session.dto.js';
import { Session } from '../../session/entities/session.entity.js';

export interface AccessPayload {
  sub: string;
  roles: string[];
}

export interface RefreshPayload {
  sub: string;
  jti: string;
  fam: string;
}

export interface AuthUser {
  sub: string;
  roles: string[];
}

export abstract class SessionStore {
  abstract create(s: CreateSessionDto): Promise<Session>;

  abstract findById(id: string): Promise<{
    id: string;
    userId: string;
    familyId: string;
    tokenHash: string;
    revokedAt: Date | null;
    expiresAt: Date;
  }>;
}
