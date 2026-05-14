import { profile } from "console";
import { Profile } from "src/profile/profile.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class User {
    //here User created just before this line, typeorm will create a table in the
    //database
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: "varchar",
        length: 24,
        nullable: true, 
        unique: true
    })
    username: string;

    @Column({
        type: "varchar",
        length: 100,
        nullable: true, // gender is optional so null is also added
        unique: true
    })
    email: string;

    @Column({
        type: 'varchar',
        length: 100,
        nullable: false
    })
    password: string;

    @OneToOne(()=> Profile,(profile) => profile.user, {
        //cascade allows you to perform delete, update, etc on the profile
        cascade: ['insert'],
        // eager: true,
        //cascade:true
    })
   // commented out join for cascade delete
   // @JoinColumn()
    profile?: Profile;

    @CreateDateColumn() //it will set the value of this created at field
    //when the record is created
    createdAt: Date; //it will be stored when user was created
    
    @UpdateDateColumn() //when any field got updated 
    updatedAt: Date; //when any field got updated

    //to add soft delete property
    @DeleteDateColumn() //it will be set when the record is deleted
    deleteAt: Date; //it will be stored when user was deleted
}