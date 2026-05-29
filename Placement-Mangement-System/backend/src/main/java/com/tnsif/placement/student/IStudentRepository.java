package com.tnsif.placement.student;

import org.springframework.data.jpa.repository.JpaRepository;

public interface IStudentRepository extends JpaRepository<StudentEntity, Integer> {

    StudentEntity findByHallTicketNo(Long hallTicketNo);
}
