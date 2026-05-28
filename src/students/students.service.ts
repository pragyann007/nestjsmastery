import { Injectable } from '@nestjs/common';
import { Student, StudentDocument } from './schemas/student.schemas';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class StudentsService {
    constructor(
        @InjectModel(Student.name) private studentModel:Model<StudentDocument>
    ){}
    async createStudent(data:Student):Promise<Student>{


        const student = await new this.studentModel(data);
        return student.save();


    }
    async getAllStudents():Promise<Student[]>{
        return await this.studentModel.find().exec();
    }

    async getStudentsById(id:string):Promise<Student|{message:string}>{
        const student = await this.studentModel.findById(id).exec();
        if(!student) return {message:"Student not found"} ;
        return student;
    }
    async updateStudent(id:string,data:Partial<Student>):Promise<Student|null|{message:string}>{

        const updatedUser = await this.studentModel.findById(id).exec();
   

        if(!updatedUser) return {message:"Student not found"};

        Object.assign(updatedUser, data);
        return updatedUser.save();

      
    }

    async deleteUse(id:string):Promise<{message:string}>{
        return await this.studentModel.findByIdAndDelete(id).exec() ? {message:"Student deleted successfully"} : {message:"Student not found"};
    }

}
