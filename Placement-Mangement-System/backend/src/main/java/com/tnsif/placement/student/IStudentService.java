package com.tnsif.placement.student;

import java.util.List;

public interface IStudentService {

    StudentEntity addStudent(StudentEntity student);

    StudentEntity updateStudent(Integer id, StudentEntity student);

    StudentEntity getStudentById(Integer id);

    StudentEntity getStudentByHallTicket(Long hallTicketNo);

    List<StudentEntity> getAllStudents();

    boolean deleteStudent(Integer id);
}
