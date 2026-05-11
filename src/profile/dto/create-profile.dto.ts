import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateProfileDto{
    @IsNumber()
    id: number;
    @IsString({message: "Name must be a string"})
    @MinLength(3, {message: "Name should have atleast 3 characters"})
    @MaxLength(100)
    @IsOptional()
    firstName?: string;
    
    @IsString({message: "Name must be a string"})
    @MinLength(3, {message: "Name should have atleast 3 characters"})
    @MaxLength(100)
    @IsOptional()
    lastName?: string;

    @IsString()
    @IsOptional()
    @MaxLength(10)
    gender?: string;

    dateOfBirth?: Date;

    @IsString()
    @IsOptional()
    bio?: string;

    @IsString()
    @IsOptional()
    profileImage?: string;

}