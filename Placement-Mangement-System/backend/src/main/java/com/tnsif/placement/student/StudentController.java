
package com.tnsif.placement.student;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private IStudentService studentService;

    // CREATE (POST)
    @PostMapping
    public ResponseEntity<StudentEntity> addStudent(@RequestBody StudentEntity student) {
        StudentEntity saved = studentService.addStudent(student);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    // READ ALL (GET)
    @GetMapping
    public ResponseEntity<List<StudentEntity>> getAllStudents() {
        return new ResponseEntity<>(studentService.getAllStudents(), HttpStatus.OK);
    }

    // READ ONE BY ID (GET)
    @GetMapping("/{id}")
    public ResponseEntity<StudentEntity> getStudentById(@PathVariable("id") Integer id) {
        StudentEntity student = studentService.getStudentById(id);
        if (student != null) {
            return new ResponseEntity<>(student, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // READ ONE BY HALL TICKET (GET)
    @GetMapping("/hallticket/{ticket}")
    public ResponseEntity<StudentEntity> getStudentByHallTicket(@PathVariable("ticket") Long ticket) {
        StudentEntity student = studentService.getStudentByHallTicket(ticket);
        if (student != null) {
            return new ResponseEntity<>(student, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // UPDATE (PUT)
    @PutMapping("/{id}")
    public ResponseEntity<StudentEntity> updateStudent(
            @PathVariable("id") Integer id,
            @RequestBody StudentEntity student) {

        StudentEntity updated = studentService.updateStudent(id, student);
        if (updated != null) {
            return new ResponseEntity<>(updated, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // DELETE (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable("id") Integer id) {
        boolean deleted = studentService.deleteStudent(id);
        if (deleted) {
            return new ResponseEntity<>("STUDENT_DELETED_SUCCESSFULLY", HttpStatus.OK);
        }
        return new ResponseEntity<>("STUDENT_NOT_FOUND", HttpStatus.NOT_FOUND);
    }
}
