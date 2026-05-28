import { Prop,SchemaFactory,Schema } from "@nestjs/mongoose";

import { Document } from "mongoose";

export type StudentDocument = Student & Document;

@Schema()
export class Student{
    @Prop()
    name:string;

    @Prop({required:true})
    email:string;

    @Prop({required:true})
    age:number;

    @Prop()
    school:string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);