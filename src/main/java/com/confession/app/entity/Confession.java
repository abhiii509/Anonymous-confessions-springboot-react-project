package com.confession.app.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Confession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;

    private int likes;

    private LocalDateTime createdAt;

    public Confession() {
        this.createdAt = LocalDateTime.now();
        this.likes = 0;
    }

    public Long getId() {
        return id;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public int getLikes() {
        return likes;
    }

    public void setLikes(int likes) {
        this.likes = likes;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}