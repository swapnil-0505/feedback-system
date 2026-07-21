package com.example.feedback.controller;

import com.example.feedback.entity.User;
import com.example.feedback.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {
    private final UserRepository userRepository;
    public AuthController(UserRepository userRepository){this.userRepository=userRepository;}

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user){
        if(userRepository.findByEmail(user.getEmail()).isPresent())
            return ResponseEntity.badRequest().body("Email already registered");
        if(user.getRole()==null || user.getRole().isBlank()) user.setRole("USER");
        return ResponseEntity.ok(userRepository.save(user));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginUser){
        Optional<User> user=userRepository.findByEmail(loginUser.getEmail());
        if(user.isPresent() && user.get().getPassword().equals(loginUser.getPassword()))
            return ResponseEntity.ok(user.get());
        return ResponseEntity.status(401).body("Invalid email or password");
    }
}
