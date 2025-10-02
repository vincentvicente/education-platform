package com.education.api.service;

import com.education.api.model.Child;
import com.education.api.model.User;
import com.education.api.model.dto.ChildRequest;
import com.education.api.repository.ChildRepository;
import com.education.api.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class ChildService {
    @Autowired
    private ChildRepository childRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Child> getAllChildrenByUserId(UUID userId) {
        return childRepository.findByUserId(userId);
    }

    public Child getChildById(UUID childId, UUID userId) {
        Child child = childRepository.findById(childId)
                .orElseThrow(() -> new RuntimeException("未找到孩子信息"));
        
        // 验证孩子是否属于当前用户
        if (!child.getUser().getId().equals(userId)) {
            throw new RuntimeException("无权访问此孩子信息");
        }
        
        return child;
    }

    public Child createChild(ChildRequest childRequest, UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UsernameNotFoundException("未找到用户"));
        
        Child child = Child.builder()
                .name(childRequest.getName())
                .age(childRequest.getAge())
                .gender(childRequest.getGender())
                .residence(childRequest.getResidence())
                .educationBackground(childRequest.getEducationBackground())
                .educationGoal(childRequest.getEducationGoal())
                .user(user)
                .build();
        
        return childRepository.save(child);
    }

    public Child updateChild(UUID childId, ChildRequest childRequest, UUID userId) {
        Child child = getChildById(childId, userId);
        
        child.setName(childRequest.getName());
        child.setAge(childRequest.getAge());
        child.setGender(childRequest.getGender());
        child.setResidence(childRequest.getResidence());
        child.setEducationBackground(childRequest.getEducationBackground());
        child.setEducationGoal(childRequest.getEducationGoal());
        
        return childRepository.save(child);
    }

    public void deleteChild(UUID childId, UUID userId) {
        Child child = getChildById(childId, userId);
        childRepository.delete(child);
    }
}


