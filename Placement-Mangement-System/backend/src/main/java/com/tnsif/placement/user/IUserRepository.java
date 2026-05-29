package com.tnsif.placement.user;

import org.springframework.data.jpa.repository.JpaRepository;

public interface IUserRepository extends JpaRepository<UserEntity, Integer> {

    UserEntity findByUserName(String userName);
}
