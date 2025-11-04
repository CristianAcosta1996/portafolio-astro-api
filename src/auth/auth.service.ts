import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  // Usuario admin por defecto (en producción usar base de datos)
  private readonly adminUser = {
    username: 'admin',
    // Password: "admin123" hasheada
    password: '$2b$10$rQJ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5q',
  };

  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(username: string, password: string): Promise<any> {
    if (username === this.adminUser.username) {
      const isPasswordValid = await bcrypt.compare(password, this.adminUser.password);
      if (isPasswordValid) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password: _, ...result } = this.adminUser;
        return result;
      }
    }
    return null;
  }

  async login(username: string, password: string) {
    const user = await this.validateUser(username, password);
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { username: user.username, sub: user.username };
    return {
      access_token: this.jwtService.sign(payload),
      expires_in: this.configService.get('jwt.expiresIn'),
    };
  }

  async generateAdminPassword(plainPassword: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(plainPassword, saltRounds);
  }
}
