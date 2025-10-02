package com.education.api.controller;

import com.education.api.model.Child;
import com.education.api.model.dto.ChildRequest;
import com.education.api.security.UserDetailsImpl;
import com.education.api.service.ChildService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/children")
public class ChildController {
    @Autowired
    private ChildService childService;

    @GetMapping
    public ResponseEntity<List<Child>> getAllChildren(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        List<Child> children = childService.getAllChildrenByUserId(userDetails.getId());
        return ResponseEntity.ok(children);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Child> getChildById(@PathVariable("id") UUID childId, 
                                             @AuthenticationPrincipal UserDetailsImpl userDetails) {
        Child child = childService.getChildById(childId, userDetails.getId());
        return ResponseEntity.ok(child);
    }

    @PostMapping
    public ResponseEntity<Child> createChild(@Valid @RequestBody ChildRequest childRequest,
                                            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        Child newChild = childService.createChild(childRequest, userDetails.getId());
        return ResponseEntity.ok(newChild);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Child> updateChild(@PathVariable("id") UUID childId,
                                            @Valid @RequestBody ChildRequest childRequest,
                                            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        Child updatedChild = childService.updateChild(childId, childRequest, userDetails.getId());
        return ResponseEntity.ok(updatedChild);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteChild(@PathVariable("id") UUID childId,
                                           @AuthenticationPrincipal UserDetailsImpl userDetails) {
        childService.deleteChild(childId, userDetails.getId());
        return ResponseEntity.noContent().build();
    }
}


