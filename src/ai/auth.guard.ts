import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader || authHeader !== 'Bearer token-mahasiswa-2026') {
      throw new UnauthorizedException('Token autentikasi tidak valid atau kosong');
    }

    return true;
  }
}