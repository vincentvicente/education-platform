package com.education.api.model.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthRequest {
    @NotBlank(message = "用户名不能为空")
    private String username; // 可以是邮箱或手机号
    
    @NotBlank(message = "密码不能为空")
    private String password;
}


