import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { rolesEnums } from '../auth/generics/roles.enum.js';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    let request = context.switchToHttp().getRequest();
    if (request.user.role == rolesEnums.ROLE_ADMIN) return true;
    return false;
  }
}
