package com.tnsif.placement.login;

import com.tnsif.placement.user.UserEntity;

public interface ILoginService {

    UserEntity authenticate(String userName, String userPassword);
}
