import { Logger, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { NextFunction } from 'express';
import { Server, Socket } from 'socket.io';
import { Member } from 'src/member/member.entity';
import { Repository } from 'typeorm';
import { AuthService } from '../auth/auth.service';

@WebSocketGateway({
  namespace: '/',
  cors: {
    credentials: true, // can send cookies / session / header with req
    origin: true, // can connect with other domain from client
  },
})
export class SockerIOGateway {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(SockerIOGateway.name);
  constructor(
    @InjectRepository(Member)
    private readonly memberRepo: Repository<Member>,
    private readonly authService: AuthService,
  ) {}

  afterInit() {
    this.logger.log('Socket Auth Init!!!!!');

    this.server.use(async (client: Socket, next: NextFunction) => {
      try {
        const token = client.handshake.headers.authorization;
        if (!token) throw new UnauthorizedException();
        const payload = await this.authService.verifyTokenAsyncWithToken(token);
        Object.assign(client.data, { payload });
        return next();
      } catch (error) {
        this.logger.log(error);
        return next(new Error('Socket Errormessage!!'));
      }
    });
  }
}
