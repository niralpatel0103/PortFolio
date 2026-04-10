package com.niralportfolio.niralportfolio.repository;
import com.niralportfolio.niralportfolio.entity.About;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AboutRepository extends JpaRepository<About, Long> {}
