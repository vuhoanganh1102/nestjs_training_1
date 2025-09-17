import { forwardRef, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Member } from 'src/member/member.entity';
import { AuthService } from './auth.service';
import { PassportModule } from '@nestjs/passport';
import { MemberStrategy } from './strategies/member.strategy';
import { MemberModule } from 'src/member/member.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Member]),
    forwardRef(() => MemberModule),
    JwtModule,
    PassportModule,
  ],
  providers: [AuthService, MemberStrategy],
  exports: [AuthService],
})
export class AuthModule {}
