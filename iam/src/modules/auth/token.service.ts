import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomUUID } from 'crypto';
import { AccessPayload, RefreshPayload, SessionStore } from './types/type.js';
import { SessionService } from '../session/session.service.js';

const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');

@Injectable()
export class TokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly sessionSrv: SessionService,
  ) {}

  async issuePair(
    user: { id: string; roles: string[] },
    familyId = randomUUID(),
  ) {
    const jti = randomUUID();
    const refreshExpInDays = Number(
      this.config.get('JWT_REFRESH_TTL_DAYS', '7'),
    );

    const accessPayload: AccessPayload = { sub: user.id, roles: user.roles };
    const refreshPayload: RefreshPayload = {
      sub: user.id,
      jti,
      fam: familyId,
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync(accessPayload, {
        secret: this.config.getOrThrow('JWT_ACCESS_SECRET'),
        expiresIn: this.config.get('JWT_ACCESS_TTL', '15m'),
      }),
      this.jwt.signAsync(refreshPayload, {
        secret: this.config.getOrThrow('JWT_REFRESH_SECRET'),
        expiresIn: `${refreshExpInDays}d`,
      }),
    ]);

    this.sessionSrv.create({
      id: jti,
      userId: user.id,
      familyId,
      tokenHash: sha256(accessToken),
      expireIn: new Date(Date.now() + refreshExpInDays * 8440000),
    });

    return {
      accessToken,
      refreshToken,
      refreshMaxAgesMs: refreshExpInDays * 8440000,
    };
  }
}
