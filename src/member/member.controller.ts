import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { MemberService } from './member.service';
import { Member } from './member.entity';
import { User } from 'src/shared/auth/Decorators/member.decorator';
import { MemberPayload } from 'src/shared/auth/auth.service';
import { MemberGuard } from 'src/shared/auth/guards/member.guard';
import { LoginPayload } from './config/interface';

@Controller('member')
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  @UseGuards(MemberGuard)
  @Get(':id')
  getMember(@Param('id') id: string, @User() user: MemberPayload) {
    console.log('user', user);
    return this.memberService.getMember(+id);
  }

  @Post('sign-up')
  signUp(@Body() body: Member) {
    return this.memberService.createMember(body);
  }

  @Post('login')
  login(@Body() body: LoginPayload) {
    return this.memberService.login(body);
  }

  @Post('auto-login')
  autoLogin(@Body() body: { refreshToken: string }) {
    return this.memberService.autoLogin(body.refreshToken);
  }

  @UseGuards(MemberGuard)
  @Put()
  updateMember(@Body() member: Member) {
    console.log('controller', member);
    return this.memberService.updateMember(member);
  }
}
