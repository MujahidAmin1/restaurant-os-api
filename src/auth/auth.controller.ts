import { Body, Controller, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { AuthResponseDto } from './dto/auth-response.dto';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';

@Controller('auth')
@ApiTags('Authentication')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a user' })
  @ApiCreatedResponse({
    description: 'User registered successfully.',
    type: AuthResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid email, password, or role.' })
  @ApiConflictResponse({ description: 'Email is already registered.' })
  register(@Body() dto: CreateAuthDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Sign in and receive a JWT' })
  @ApiOkResponse({ description: 'Login successful.', type: AuthResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid request body.' })
  login(@Body() dto: LoginAuthDto) {
    return this.authService.login(dto);
  }
}
