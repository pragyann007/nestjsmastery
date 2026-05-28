import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentDto } from './Dtos/students.dto';

@Controller('students')
export class StudentsController {

    constructor(
        private readonly studentsService:StudentsService
    ){}
   
    @Get()
    getAllStudents(){
        return  this.studentsService.getAllStudents();
    }

    @Get(":id")
    getStudentById(@Param("id" )  id:string){
        return this.studentsService.getStudentsById(id);
}

@Post()
createStudent(@Body() data:StudentDto){


    return this.studentsService.createStudent(data);

}

@Patch(":id")
updateStudent(@Param("id") id:string,@Body() data:Partial<StudentDto>){
    return this.studentsService.updateStudent(id,data);
}

@Delete(":id")
deleteStudent(@Param("id") id:string){
    return this.studentsService.deleteUse(id);
}


}
