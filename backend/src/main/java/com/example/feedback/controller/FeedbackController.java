package com.example.feedback.controller;

import com.example.feedback.entity.Feedback;
import com.example.feedback.entity.User;
import com.example.feedback.repository.FeedbackRepository;
import com.example.feedback.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin("*")
public class FeedbackController {
    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;

    public FeedbackController(FeedbackRepository feedbackRepository, UserRepository userRepository){
        this.feedbackRepository=feedbackRepository; this.userRepository=userRepository;
    }

    @PostMapping("/{userId}")
    public ResponseEntity<?> addFeedback(@PathVariable Long userId, @RequestBody Feedback feedback){
        User user=userRepository.findById(userId).orElse(null);
        if(user==null) return ResponseEntity.badRequest().body("User not found");
        feedback.setUser(user);
        return ResponseEntity.ok(feedbackRepository.save(feedback));
    }

    @GetMapping("/user/{userId}")
    public List<Feedback> getUserFeedback(@PathVariable Long userId){
        return feedbackRepository.findByUserId(userId);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateFeedback(@PathVariable Long id, @RequestBody Feedback updated){
        Feedback feedback=feedbackRepository.findById(id).orElse(null);
        if(feedback==null) return ResponseEntity.notFound().build();
        feedback.setMessage(updated.getMessage());
        feedback.setRating(updated.getRating());
        return ResponseEntity.ok(feedbackRepository.save(feedback));
    }
}
