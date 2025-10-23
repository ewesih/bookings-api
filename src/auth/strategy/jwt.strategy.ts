import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: '8f4d7a2e1c9b6a3f0e5d8c7b2a9f4e1d3c6b8a0e7f2d5c9b8a3e1f6d4c7a9b2e0f5d8c3b6a9e1f4'
        })
    }

    async validate(payload: any) {
        return payload;
    }
}