import { Controller, Get, Param, Post, Query, ParseIntPipe, DefaultValuePipe, ValidationPipe, Body, ParseBoolPipe, Patch, Delete } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dtos/create-user.dto";
// import { GetUserParamDto } from "./dtos/get-user-param.dto";
// import { UpdateUserDto } from "./dtos/update-user.dto";

//http://localhost:3000/users
@Controller("users")
export class UsersController {
  constructor(private usersService: UsersService) { }
  //routing decorators
  //http://localhost:3000/users?limit=2&page=1
  @Get(":isMarried")
  getUsers(
    //@Query("limit", new DefaultValuePipe(10), ParseIntPipe) limit: number, @Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number,
    //@Param() 
    // param: GetUserParamDto
  ) {
    //not right method
    //console.log(limit, page)
    // const usersService = new UsersService();
    // if(query.gender){
    //     return usersService.users.filter(user => user.gender === query.gender);
    // }

    return this.usersService.getAllUsers();
  }

  //adding question mark to make the parameter optional
  @Get(":id/:name/:gender?")
  getUserById(@Param("id", ParseIntPipe) id: number) {
    //param decorator is used to extract the parameters from the URL and sets it to object params
    //adding id in @Param("id") to extract the id parameter from the URL and sets it to variable id

    // const usersService = new UsersService();
    return this.usersService.getUserById(id);
  }


  //   @Post()
  //   createUser(){
  //     const user = {id:3, name:"merry", email: "merry@gmail.com", gender: "female", isMarried: false};
  //     const usersService = new UsersService();
  //     usersService.createUser(user);
  //     return "A new User has been created"
  //   }
  @Post()

  createUser(@Body() user: CreateUserDto) {
    //i want to keep this validation pipw globally and this vaidation pipe will be applied to all the controller
    //method. so we will go to main.ts file and add this validation pipe globally 
    //this.usersService.createUser(user);
    // return "A new user with id " + user.id + " has been created";
    this.usersService.createUser(user);
  }

  //mapped type
  @Patch()
  updateUser(@Body() body: UpdateUserDto) {
    //in patch request, we are not going to pass complete user object
    //{email:"", isMarried: true}

  }

  @Delete("id")
  public deleteUser(@Param("id", ParseIntPipe) id: number){
    return this.usersService.deleteUser(id)

  }
}