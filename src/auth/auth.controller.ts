import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { SignupDto, LoginDto } from './auth.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiOperation({
    summary: 'Create a new account',
    description: 'Register with email + password. Returns a JWT token.',
  })
  @ApiResponse({
    status: 201,
    description: 'Account created. Copy the access_token and use it in Authorize.',
    schema: {
      example: {
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        token_type: 'Bearer',
        user: { id: '664abc...', email: 'user@example.com' },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Email already in use' })
  signup(@Body() dto: SignupDto) {
    return this.authService.signup(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK) // POST normally returns 201, but login should return 200
  @ApiOperation({
    summary: 'Login to existing account',
    description: 'Returns a JWT token on success.',
  })
  @ApiResponse({
    status: 200,
    description: 'Login successful. Copy the access_token and use it in Authorize.',
  })
  @ApiResponse({ status: 401, description: 'Invalid email or password' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
