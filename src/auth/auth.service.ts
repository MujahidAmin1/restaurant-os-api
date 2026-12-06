import {
  ConflictException,
  Injectable,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { Role } from './role.enum';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    @Optional() private readonly prisma: PrismaService,
    @Optional() private readonly jwtService?: JwtService,
  ) {}

  async register(dto: CreateAuthDto) {
    this.requireDependencies();
    const email = dto.email.trim().toLowerCase();
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new ConflictException('Email is already registered');

    const user = await this.prisma.user.create({
      data: {
        email,
        passwordHash: await bcrypt.hash(dto.password, 12),
        role: dto.role ?? Role.CASHIER,
      },
    });
    return this.issueToken(user);
  }

  async login(dto: LoginAuthDto) {
    this.requireDependencies();
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.trim().toLowerCase() },
    });
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.issueToken(user);
  }

  private issueToken(user: { id: string; email: string; role: string }) {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role as unknown as Role,
    };
    return { accessToken: this.jwtService!.sign(payload), user: payload };
  }

  private requireDependencies(): void {
    if (!this.prisma || !this.jwtService)
      throw new Error('Auth dependencies are not configured');
  }
}
