import { ForbiddenException, Injectable, Req } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { Request } from 'express';
import { AuthDto, LoginDto } from './dto';
import * as argon from 'argon2'
import { PrismaClientKnownRequestError } from 'generated/prisma/runtime/library';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
    constructor(private db: DatabaseService, private jwt: JwtService, private config: ConfigService) { }

    async signup(dto: AuthDto) {
        //generate password
        const hash = await argon.hash(dto.password);
        console.log("password gen", hash)

        //save user in db
        try {
            const user = await this.db.user.create(
                {
                    data: {
                        email: dto.email,
                        hash,
                        firstName: dto.firstName,
                        lastName: dto.lastName
                    },
                }
            );
            console.log("user details saved", user)
            //return saved user info
            return user;
            console.log("user created", user)
        } catch (error) {
            console.log("erorr", error)
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new ForbiddenException("Details taken");
                }
            } else {
                throw error
            }
        }

    }


    async login(dto: LoginDto) {
        //find user by email
        const user = await this.db.user.findUnique({
            where: {
                email: dto.email
            }
        })

        console.log("user email found", user)

        //if user was not found throw error
        if (!user) throw new ForbiddenException("Invalid login details");
        //compare password
        const comparePass = await argon.verify(user.hash, dto.password)
        //if password is incorrect , throw error
        if (!comparePass) throw new ForbiddenException("Invalid login details");

        // return user;
        return this.signToken(user.id, user.email)
    }


    async signToken(userId: number, email: string): Promise<{ access_token: string, email: string }> {
        const payload = {
            sub: userId,
            email,
        };

        const secret = this.config.get<string>('JWT_SECRET');

        const token = await this.jwt.signAsync(payload, {
            expiresIn: "90m",
            secret: secret,
        });

        return {
            access_token: token,
            email: email
        };
    }




}