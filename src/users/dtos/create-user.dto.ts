import { IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { CreateProfileDto } from "src/profile/dto/create-profile.dto";
export class CreateUserDto {
    // @IsNumber()
    // id: number;
    // @IsString({message: "Name must be a string"})
    // @IsNotEmpty()
    // @MinLength(3, {message: "Name should have atleast 3 characters"})
    // @MaxLength(100)
    // firstName: string;
    
    // @IsString({message: "Name must be a string"})
    // @IsNotEmpty()
    // @MinLength(3, {message: "Name should have atleast 3 characters"})
    // @MaxLength(100)
    // lastName: string;

    @IsEmail()
    @IsNotEmpty()
    @MaxLength(100)
    email: string; 

    @IsNotEmpty()
    @MaxLength(24)
    username: string; 
    //to make gender optional 
    // @IsString()
    // @IsOptional()
    // @MaxLength(10)
    // gender?: string;
    // @IsBoolean()
    // isMarried: boolean;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    password: string;

    @IsOptional()
    profile?: CreateProfileDto | null;
}