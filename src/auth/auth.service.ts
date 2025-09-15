import { Injectable, Req } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { Request } from 'express';


@Injectable()
export class AuthService {
    constructor(private db: DatabaseService) { }

    login() {
        // console.log("req info", req)
        return {
            msg: 'hey there ! i just signed up on services'
        }
    }


    signup() {
        return 'Hey there ! i just signed in servicessss'
    }
}