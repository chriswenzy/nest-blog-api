import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/index';

@Injectable()
export class DatabaseService extends PrismaClient {
    constructor() {
        super({
            datasources: {
                db: {
                    url: 'postgresql://postgres:root@localhost:5433/blog_db'
                }
            }
        })
    }
}
