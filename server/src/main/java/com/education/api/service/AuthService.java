package com.education.api.service;

import com.education.api.model.User;
import com.education.api.model.dto.AuthRequest;
import com.education.api.model.dto.AuthResponse;
import com.education.api.model.dto.RegisterRequest;
import com.education.api.repository.UserRepository;
import com.education.api.security.JwtUtils;
import com.education.api.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtils jwtUtils;

    public AuthResponse authenticateUser(AuthRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        
        return AuthResponse.builder()
                .token(jwt)
                .id(userDetails.getId())
                .name(userDetails.getName())
                .email(userDetails.getEmail())
                .phoneNumber(userDetails.getPhoneNumber())
                .build();
    }

    public AuthResponse registerUser(RegisterRequest registerRequest) {
        // 检查邮箱是否已存在
        if (registerRequest.getEmail() != null && 
                userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new RuntimeException("邮箱已被使用");
        }

        // 检查手机号是否已存在
        if (userRepository.existsByPhoneNumber(registerRequest.getPhoneNumber())) {
            throw new RuntimeException("手机号已被使用");
        }

        // 检查微信ID是否已存在
        if (registerRequest.getWechatId() != null && 
                userRepository.existsByWechatId(registerRequest.getWechatId())) {
            throw new RuntimeException("微信账号已被使用");
        }

        // 创建新用户
        User user = User.builder()
                .name(registerRequest.getName())
                .email(registerRequest.getEmail())
                .phoneNumber(registerRequest.getPhoneNumber())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .wechatId(registerRequest.getWechatId())
                .isWechatOnly(registerRequest.getIsWechatOnly() != null ? registerRequest.getIsWechatOnly() : false)
                .build();

        userRepository.save(user);

        // 登录新注册的用户
        AuthRequest loginRequest = new AuthRequest();
        loginRequest.setUsername(registerRequest.getEmail() != null ? 
                registerRequest.getEmail() : registerRequest.getPhoneNumber());
        loginRequest.setPassword(registerRequest.getPassword());
        
        return authenticateUser(loginRequest);
    }
}


