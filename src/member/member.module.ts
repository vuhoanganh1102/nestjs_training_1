import { forwardRef, Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { Member } from './member.entity';
import { MemberController } from './member.controller';
import { MemberService } from './member.service';
import { AuthModule } from 'src/shared/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Member]), forwardRef(() => AuthModule)],
  controllers: [MemberController],
  providers: [MemberService],
  exports: [MemberService],
})
export class MemberModule {}
