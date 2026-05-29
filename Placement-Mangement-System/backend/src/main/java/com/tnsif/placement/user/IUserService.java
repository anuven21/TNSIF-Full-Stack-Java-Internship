package com.tnsif.placement.user;

import java.util.List;

public interface IUserService {

    UserEntity addUser(UserEntity user);

    UserEntity updateUser(Integer id, UserEntity user);

    UserEntity getUserById(Integer id);

    List<UserEntity> getAllUsers();

    boolean deleteUser(Integer id);
}
