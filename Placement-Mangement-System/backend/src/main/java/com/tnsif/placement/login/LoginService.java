package com.tnsif.placement.login;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tnsif.placement.user.IUserRepository;
import com.tnsif.placement.user.UserEntity;

@Service
public class LoginService implements ILoginService {

    @Autowired
    private IUserRepository userRepository;

    @Override
    public UserEntity authenticate(String userName, String userPassword) {
        UserEntity user = userRepository.findByUserName(userName);
        if (user != null && user.getUserPassword().equals(userPassword)) {
            return user;
        }
        return null;
    }
}
