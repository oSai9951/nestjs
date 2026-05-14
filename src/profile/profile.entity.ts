import { User } from "src/users/user.entity";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Profile {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: "varchar",
        length: 100,
        nullable: true,
    })
    firstName: string;

    @Column({
        type: "varchar",
        length: 100,
        nullable: true,
    })
    lastName: string;

    @Column({
        type: "varchar",
        length: 10,
        nullable: true,
    })
    gender: string;

    @Column({
        type: "timestamp",
        nullable: true,
    })
    dateOfBirth: Date;

    @Column({
        type: "text",
        nullable: true,
    })
    bio: string;

    @Column({
        type: "text",
        nullable: true,
    })
    profileImage: string;

    @OneToOne(()=> User, (user)=> user.profile, {
        //when profile is deleted, then user is deleted
        onDelete: 'CASCADE'
    })
    //for cascade delete, i am using join so that the profile is deleted when user is deleted
    @JoinColumn()
    user: User
}