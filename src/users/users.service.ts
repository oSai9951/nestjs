import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { AuthService } from 'src/auth/auth.service';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dtos/create-user.dto';
import { Profile } from 'src/profile/profile.entity';

@Injectable()
//this will simply tell nest js that user service is a provider that it can be
//provided in any other class
export class UsersService {
  //in class we have a property, not a variable
  constructor(
    // @Inject(forwardRef(() => AuthService)) private readonly authService: AuthService

    // we want to create a user repository and we want to inject it.
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>
  ) { }

  // users: {
  //   id: number;
  //   name: string;
  //   email: string;
  //   gender: string;
  //   isMarried: boolean;
  //   password: string;
  // }[] = [
  //   {
  //     id: 1,
  //     name: 'john',
  //     email: 'john@gmail.com',
  //     gender: 'male',
  //     isMarried: false,
  //     password: 'john123'
  //   },
  //   {
  //     id: 2,
  //     name: 'mark',
  //     email: 'mark@gmail.com',
  //     gender: 'male',
  //     isMarried: true,
  //       password: 'mark123'
  //   },
  // ];

  getAllUsers() {
    //before returning the user, i want to check if it is authenticated or not
    // if(this.authService.isAuthenticated){
    //     return this.users;
    // }
    // return "You are not logged";
    return this.userRepository.find({
      //eager loading
      relations: {
        profile: true
      }
    })

  }

  getUserById(id: number) {
    return this.userRepository.findOneBy({ id });
  }

  public async createUser(
    // user: {
    // id: number;
    // name: string;
    // email: string;
    // gender: string;
    // isMarried: boolean;
    // password: string;
    // }
    userDto: CreateUserDto
  ) {
    // this.users.push(user);

    // validate if a user exist with the given email
    // const user = await this.userRepository.findOneBy({
    //   where: {
    //     email: userDto.email
    //   }
    // });
    //handle the error
    // if (user) {
    //   return "The user with given email already exists"
    // }

    //create that user
    //here we have only created an object using user dto
    //const newUser = this.userRepository.create(userDto)

    //now we have to save it in the database using save function.
    //save function is an async function so we have to await it.
    //return await this.userRepository.save(newUser);

    // -- end of above logic
    //create a profile. if we must want profile to be created whe user is created
    userDto.profile = userDto.profile ?? {}
    // cascade is true so this step is not required
    //  let profile = this.profileRepository.create(userDto.profile)
    //  await this.profileRepository.save(profile)

    //create user object
    let user = this.userRepository.create(userDto)

    //set the profile 
    user.profile = profile //typeorm will take care of assigning the profile id
    //save the user object
    return await this.userRepository.save(user);
  }

  public async deleteUser(id: number){
    //find the user with given ID
    //commented thus out because cascade delete is enabled in user entity
    // let user = await this.userRepository.findOneBy({
    //   id})

    //Delete user
    await this.userRepository.delete(id)

    //delete the profile
  //commented this out because cascade delete is enabled in user entity
    // await this.profileRepository.delete(user.profile.id)

    //send a response
    return {deleted: true}
  }
}
