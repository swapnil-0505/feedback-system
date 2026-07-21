package com.example.feedback.controller;

import com.example.feedback.entity.Feedback;
import com.example.feedback.repository.FeedbackRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminController {
    private final FeedbackRepository feedbackRepository;
    public AdminController(FeedbackRepository feedbackRepository){this.feedbackRepository=feedbackRepository;}

    @GetMapping("/feedback")
    public List<Feedback> getAllFeedback(){return feedbackRepository.findAll();}

    @PutMapping("/feedback/{id}")
    public ResponseEntity<?> updateFeedback(@PathVariable Long id, @RequestBody Feedback updated){
        Feedback feedback=feedbackRepository.findById(id).orElse(null);
        if(feedback==null) return ResponseEntity.notFound().build();
        feedback.setMessage(updated.getMessage());
        feedback.setRating(updated.getRating());
        return ResponseEntity.ok(feedbackRepository.save(feedback));
    }

    @DeleteMapping("/feedback/{id}")
    public ResponseEntity<?> deleteFeedback(@PathVariable Long id){
        if(!feedbackRepository.existsById(id)) return ResponseEntity.notFound().build();
        feedbackRepository.deleteById(id);
        return ResponseEntity.ok("Feedback deleted successfully");
    }
}
