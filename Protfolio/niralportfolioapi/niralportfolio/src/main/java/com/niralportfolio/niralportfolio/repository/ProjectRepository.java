package com.niralportfolio.niralportfolio.repository;
import com.niralportfolio.niralportfolio.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProjectRepository extends JpaRepository<Project, String> {}
