import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '../../config/config.service';
import { ConfigKey } from '../../config/config.key';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get(ConfigKey.JWT_SECRET),
    });
  }

  // Se ejecuta una vez que el token fue verificado; lo que retorna
  // queda disponible como request.user en los controllers protegidos
  async validate(payload: any) {
    return { id: payload.id, email: payload.email };
  }
}
