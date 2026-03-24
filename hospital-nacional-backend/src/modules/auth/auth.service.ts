import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { successResponse } from 'src/utils/response.utils';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(body: { username: string; password: string }) {
    const { username, password } = body;
    if (username !== 'admin' || password !== 'admin') {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const payload = {
      sub: 'user-1',
      username: 'admin',
      role: 'admin',
    };
    const token = this.jwtService.sign(payload);

    return successResponse(
      {
        access_token: token,
        user: {
          id: 'user-1',
          name: 'admin',
          role: 'admin',
        },
      },
      'Login successful',
    );
  }
}
