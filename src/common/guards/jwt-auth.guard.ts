import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Usage: add @UseGuards(JwtAuthGuard) to any controller method
// If the token is missing or invalid, the request will fail with 401 Unauthorized
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
