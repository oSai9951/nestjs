import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class TweetService {
    constructor(private readonly userService: UsersService) {

    }
  tweets: { text: String; date: Date; userId: Number }[] = [
    {
      text: 'Hello, World!',
      date: new Date('2023-01-01'),
      userId: 1,
    },
    {
      text: 'some other tweet',
      date: new Date('2023-01-06'),
      userId: 2,
    },
    {
      text: 'some more tweet',
      date: new Date('2023-01-03'),
      userId: 3,
    },
  ];

  getTweetes(userId: Number){
    const user = this.userService.getUserById(userId);
    const tweets = this.tweets.filter(tweet => tweet.userId === userId);
    const response = tweets.map(t=> {
        return {
            text: t.text,
            date: t.date,
            name: user?.name
        }
    })
    return response;
  }
}
