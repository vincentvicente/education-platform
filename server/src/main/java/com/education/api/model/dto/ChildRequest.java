package com.education.api.model.dto;

import com.education.api.model.Child;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ChildRequest {
    @NotBlank(message = "姓名不能为空")
    private String name;
    
    @NotNull(message = "年龄不能为空")
    @Min(value = 0, message = "年龄必须是正数")
    @Max(value = 18, message = "年龄必须小于或等于18岁")
    private Integer age;
    
    @NotNull(message = "性别不能为空")
    private Child.Gender gender;
    
    @NotBlank(message = "居住地不能为空")
    private String residence;
    
    private String educationBackground;
    private String educationGoal;
}


