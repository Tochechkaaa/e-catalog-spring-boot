package com.kursach.electronic_catalog_backend.controller;

import com.kursach.electronic_catalog_backend.dto.LoginRequest;
import com.kursach.electronic_catalog_backend.dto.LoginResponse;
import com.kursach.electronic_catalog_backend.model.User;
import com.kursach.electronic_catalog_backend.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest, HttpSession session) {
        Optional<User> userOpt = userService.findByUsername(loginRequest.getUsername());

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new LoginResponse("Invalid username or password", null));
        }

        User user = userOpt.get();
        if (!userService.validatePassword(user, loginRequest.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new LoginResponse("Invalid username or password", null));
        }

        session.setAttribute("userId", user.getId());
        session.setAttribute("username", user.getUsername());
        session.setAttribute("role", user.getRole());

        return ResponseEntity.ok(new LoginResponse("Login successful", user.getRole()));
    }

    @PostMapping("/logout")
    public ResponseEntity<LoginResponse> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(new LoginResponse("Logout successful", null));
    }

    @GetMapping("/check")
    public ResponseEntity<LoginResponse> checkAuth(HttpSession session) {
        String role = (String) session.getAttribute("role");
        if (role != null) {
            return ResponseEntity.ok(new LoginResponse("Authenticated", role));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(new LoginResponse("Not authenticated", null));
    }
}
