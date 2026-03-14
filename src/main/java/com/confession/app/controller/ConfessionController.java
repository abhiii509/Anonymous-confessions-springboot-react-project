package com.confession.app.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.confession.app.entity.Confession;
import com.confession.app.service.ConfessionService;

@RestController
@RequestMapping("/confessions")
@CrossOrigin
public class ConfessionController {

    @Autowired
    private ConfessionService service;

    @PostMapping
    public Confession addConfession(@RequestBody Confession confession) {
        return service.saveConfession(confession);
    }

    @GetMapping
    public List<Confession> getAllConfessions() {
        return service.getAllConfessions();
    }

    @DeleteMapping("/{id}")
    public void deleteConfession(@PathVariable Long id) {
        service.deleteConfession(id);
    }

    // ⭐ Like API
    @PutMapping("/{id}/like")
    public Confession likeConfession(@PathVariable Long id) {
        return service.likeConfession(id);
    }
}