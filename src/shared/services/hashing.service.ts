import { Injectable } from '@nestjs/common';
import { compare, hash } from 'bcrypt';
import 'dotenv/config';

const saltOrRounds = 10;

@Injectable()
export class HashingService {
  has(value: string) {
    return hash(value, saltOrRounds);
  }
  compare(value: string, hash: string) {
    return compare(value, hash);
  }
}
