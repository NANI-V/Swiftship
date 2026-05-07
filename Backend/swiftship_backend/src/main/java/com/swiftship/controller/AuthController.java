package com.swiftship.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.swiftship.config.JwtUtil;
import com.swiftship.entity.User;
import com.swiftship.repository.UserRepository;

@RestController
@RequestMapping("/auth")

public class AuthController {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    // ✅ Register
    @PostMapping("/register")
    public Object register(@RequestBody User user) {
    	
    	User existingUser =
                userRepository.findByEmail(user.getEmail());

        if (existingUser != null) {
        	 return "Email already exists";
        }


        user.setPassword(
            passwordEncoder.encode(user.getPassword())
        );

        return userRepository.save(user);
    }

    // ✅ Login
    @PostMapping("/login")
    public String login(@RequestBody User user) {

        System.out.println("LOGIN EMAIL: " + user.getEmail());

        User existingUser =
            userRepository.findByEmail(user.getEmail());

        // ✅ Check user exists
        if (existingUser == null) {
            return "User not found";
        }

        // ✅ Check password exists
        if (existingUser.getPassword() == null) {
            return "Password missing in DB";
        }

        // ✅ BCrypt password check
        if (!passwordEncoder.matches(
                user.getPassword(),
                existingUser.getPassword()
        )) {
            return "Invalid Password";
        }

        // ✅ Check role exists
        if (existingUser.getRole() == null) {
            return "Role missing in DB";
        }

        return JwtUtil.generateToken(
            existingUser.getEmail(),
            existingUser.getRole()
        );
    }
  
    }