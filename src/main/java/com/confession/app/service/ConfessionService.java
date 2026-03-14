package com.confession.app.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.confession.app.entity.Confession;
import com.confession.app.repository.ConfessionRepository;

@Service
public class ConfessionService {

    @Autowired
    private ConfessionRepository repository;

    public Confession saveConfession(Confession confession) {
        return repository.save(confession);
    }

    // ⭐ Get confessions sorted by newest first
    public List<Confession> getAllConfessions() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    public void deleteConfession(Long id) {
        repository.deleteById(id);
    }

    // ⭐ Like Feature
    public Confession likeConfession(Long id) {
        Confession confession = repository.findById(id).orElseThrow();
        confession.setLikes(confession.getLikes() + 1);
        return repository.save(confession);
    }

}