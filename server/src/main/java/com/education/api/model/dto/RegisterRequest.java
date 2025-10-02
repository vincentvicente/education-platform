package com.education.api.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    @NotBlank(message = "姓名不能为空")
    private String name;
    
    @Email(message = "请输入有效的电子邮箱地址")
    private String email;
    
    @NotBlank(message = "手机号不能为空")
    @Pattern(regexp = "^1\\d{10}$", message = "请输入有效的11位手机号码")
    private String phoneNumber;
    
    @NotBlank(message = "密码不能为空")
    private String password;
    
    private String wechatId;
    private Boolean isWechatOnly;
}


