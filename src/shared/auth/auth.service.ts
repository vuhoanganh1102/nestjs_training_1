import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export interface MemberPayload {
  id: number;
  description: string;
  name: string;
}
@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async verifyTokenAsyncWithToken(token: string): Promise<MemberPayload> {
    return await this.jwtService.verifyAsync(token, {
      secret: process.env.JWT_SECRET_KEY,
    });
  }

  async signAccessTokenWithPayload(payload: MemberPayload) {
    return await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET_KEY,
      expiresIn: '30m',
    });
  }

  async signRefreshTokenWithPayload(payload: MemberPayload) {
    return await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET_KEY,
      expiresIn: '30d',
    });
  }
}
