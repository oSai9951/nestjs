import { Module, forwardRef } from "@nestjs/common";
import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";
import { AuthModule } from "src/auth/auth.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { Profile } from "src/profile/profile.entity";

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  //to use user service in tweet module, we need to export it
  exports: [UsersService],
  // imports: [
  //   TypeOrmModule.forFeature([User]),
  //   forwardRef(() => AuthModule)
  // ],
  imports: [TypeOrmModule.forFeature([User, Profile])]
})

export class UsersModule {

}