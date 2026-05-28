import { IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator"

export interface iStudent{
    name:string;
    email:string;
    age:number;
    school:string;
}



export class StudentDto{
    @IsString()
    @IsNotEmpty()
    name:string;

    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsNumber()
    age:number;

    @IsString()
    @MinLength(3)
    @MaxLength(50)
    school:string;
}
