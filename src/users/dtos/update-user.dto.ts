import { PartialType } from "@nestjs/mapped-types";
import { CreateUserDto } from "./create-user.dto";
import e from "express";
import { IsNotEmpty, IsNumber } from "class-validator";
export class UpdateUserDto extends PartialType(CreateUserDto) {
    
}