package com.tnsif.placement.login;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import com.tnsif.placement.user.UserEntity;

@RestController
@RequestMapping("/api/login")
public class LoginController {

    @Autowired
    private ILoginService loginService;

    @PostMapping
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {

        UserEntity user = loginService.authenticate(
                request.getUserName(),
                request.getUserPassword()
        );

        if (user != null) {
            LoginResponse response =
                    new LoginResponse("LOGIN_SUCCESS", user.getUserRole());
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            LoginResponse response =
                    new LoginResponse("INVALID_CREDENTIALS", null);
            return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
        }
    }
}
