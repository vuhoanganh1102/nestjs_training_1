import { HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Member } from './member.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthService } from 'src/shared/auth/auth.service';
import { LoginPayload, LoginResponse } from './config/interface';
import * as bcrypt from 'bcrypt';
@Injectable()
export class MemberService {
  constructor(
    @InjectRepository(Member)
    private readonly memberRepo: Repository<Member>,
    private readonly authService: AuthService,
  ) {}

  async getMember(id: number) {
    return await this.memberRepo.findOne({ where: { id } });
  }

  async updateMember(member: Member) {
    console.log(member);
    return await this.memberRepo.save(member);
  }

  async createMember(member: Member) {
    const hashPassword = await bcrypt.hash(
      member.password,
      Number(process.env.SALT_ROUNDS),
    );

    await this.memberRepo.save({ ...member, password: hashPassword });
    return { statusCode: HttpStatus.OK, message: 'Successfully' };
  }

  async autoLogin(refreshToken: string) {
    try {
      const verifyRefreshToken =
        await this.authService.verifyTokenAsyncWithToken(refreshToken);
      return {
        accessToken:
          await this.authService.signAccessTokenWithPayload(verifyRefreshToken),
        refreshToken,
      };
    } catch (err) {
      console.log(err);
      throw new UnauthorizedException();
    }
  }

  async login(payload: LoginPayload): Promise<LoginResponse> {
    const { name, password } = payload;

    const getMember = await this.memberRepo.findOne({
      select: ['id', 'name', 'description', 'password'],
      where: { name },
    });
    if (!getMember) throw new Error('Wrong login information!!');

    const decodePw = bcrypt.compare(password, getMember.password);

    if (!decodePw) throw new UnauthorizedException();

    const getPayload = {
      id: getMember.id,
      name: getMember.name,
      description: getMember.description,
    };
    const [accessToken, refreshToken] = await Promise.all([
      this.authService.signAccessTokenWithPayload(getPayload),
      this.authService.signRefreshTokenWithPayload(getPayload),
    ]);
    return {
      accessToken,
      refreshToken,
    };
  }
}
