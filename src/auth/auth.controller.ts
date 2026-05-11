import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){

    }
    @Post()
    login(@Body() { email, password }: { email: string; password: string }){
//checking if given user has email and password
   return this.authService.login(email, password);
    }
}
