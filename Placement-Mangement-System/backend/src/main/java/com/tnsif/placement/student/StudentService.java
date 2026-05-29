
package com.tnsif.placement.student;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService implements IStudentService {

    @Autowired
    private IStudentRepository studentRepository;

    @Override
    public StudentEntity addStudent(StudentEntity student) {
        return studentRepository.save(student);
    }

    @Override
    public StudentEntity updateStudent(Integer id, StudentEntity student) {
        StudentEntity existing = studentRepository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setStudentName(student.getStudentName());
        existing.setBranch(student.getBranch());
        existing.setCourse(student.getCourse());
        existing.setYearOfPassing(student.getYearOfPassing());
        existing.setCgpa(student.getCgpa());
        existing.setEmailId(student.getEmailId());
        existing.setPhoneNo(student.getPhoneNo());
        existing.setHallTicketNo(student.getHallTicketNo());
        existing.setUserId(student.getUserId());

        return studentRepository.save(existing);
    }

    @Override
    public StudentEntity getStudentById(Integer id) {
        return studentRepository.findById(id).orElse(null);
    }

    @Override
    public StudentEntity getStudentByHallTicket(Long hallTicketNo) {
        return studentRepository.findByHallTicketNo(hallTicketNo);
    }

    @Override
    public List<StudentEntity> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    public boolean deleteStudent(Integer id) {
        StudentEntity existing = studentRepository.findById(id).orElse(null);
        if (existing != null) {
            studentRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
