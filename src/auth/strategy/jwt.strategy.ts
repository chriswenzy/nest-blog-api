import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { DatabaseService } from '../../database/database.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'auth-jwt') {
    constructor(
        private config: ConfigService,
        private db: DatabaseService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: config.get<string>('JWT_SECRET') || '',
        });
    }

    async validate(payload: { sub: number; email: string }) {
        console.log('payload:', payload);

        const user = await this.db.user.findUnique({
            where: { id: payload.sub },
        });

        if (!user) {
            return null;
        }
        const { hash, ...result } = user;
        return result;
    }
}
