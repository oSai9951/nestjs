import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Profile } from './profile.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProfileService {
    @InjectRepository(Profile)
constructor(private readonly profileRepository: Repository<Profile>){}

public getProfile(){
    return this.profileRepository.find({
        relations: {
            user: true
        }
    });
}
}
