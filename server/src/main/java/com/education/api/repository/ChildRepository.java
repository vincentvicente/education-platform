package com.education.api.repository;

import com.education.api.model.Child;
import com.education.api.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ChildRepository extends JpaRepository<Child, UUID> {
    List<Child> findByUser(User user);
    List<Child> findByUserId(UUID userId);
}


