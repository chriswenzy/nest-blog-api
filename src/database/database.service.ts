import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/index';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DatabaseService extends PrismaClient {
    constructor(config: ConfigService) {
        super({
            datasources: {
                db: {
                    url: config.get('DATABASE_URL')
                }
            }
        })

    }
}
