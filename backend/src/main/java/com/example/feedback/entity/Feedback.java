package com.example.feedback.entity;

import jakarta.persistence.*;

@Entity
public class Feedback {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String message;
    private int rating;
    @ManyToOne @JoinColumn(name="user_id")
    private User user;

    public Feedback() {}
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getMessage(){return message;} public void setMessage(String message){this.message=message;}
    public int getRating(){return rating;} public void setRating(int rating){this.rating=rating;}
    public User getUser(){return user;} public void setUser(User user){this.user=user;}
}
