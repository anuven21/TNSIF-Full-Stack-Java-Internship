package com.tnsif.placement.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService implements IUserService {

    @Autowired
    private IUserRepository userRepository;

    @Override
    public UserEntity addUser(UserEntity user) {
        return userRepository.save(user);
    }

    @Override
    public UserEntity updateUser(Integer id, UserEntity user) {
        UserEntity existing = getUserById(id);
        if (existing != null) {
            existing.setUserName(user.getUserName());
            existing.setUserPassword(user.getUserPassword());
            existing.setUserRole(user.getUserRole());
            return userRepository.save(existing);
        }
        return null;
    }

    @Override
    public UserEntity getUserById(Integer id) {
        return userRepository.findById(id).orElse(null);
    }

    @Override
    public List<UserEntity> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public boolean deleteUser(Integer id) {
        UserEntity existing = getUserById(id);
        if (existing != null) {
            userRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
