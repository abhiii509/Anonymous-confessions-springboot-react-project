package com.confession.app.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.confession.app.entity.Confession;

public interface ConfessionRepository extends JpaRepository<Confession, Long> {

    List<Confession> findAllByOrderByCreatedAtDesc();

}