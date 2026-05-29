package com.tnsif.placement.login;

public class LoginResponse {

    private String message;
    private String userRole;

    public LoginResponse(String message, String userRole) {
        this.message = message;
        this.userRole = userRole;
    }

    public String getMessage() {
        return message;
    }

    public String getUserRole() {
        return userRole;
    }
}
