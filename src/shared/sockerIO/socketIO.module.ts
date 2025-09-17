import { forwardRef, Module } from '@nestjs/common';
import { SockerIOGateway } from './sockerIOGateway';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Member } from 'src/member/member.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Member]), forwardRef(() => AuthModule)],
  providers: [SockerIOGateway],
  exports: [],
})
export class SocketIOModule {}
