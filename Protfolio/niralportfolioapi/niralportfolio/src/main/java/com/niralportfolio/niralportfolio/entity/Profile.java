package com.niralportfolio.niralportfolio.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "profile")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Profile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String email;
    private String resumeUrl;
    
    // Social Links
    private String github;
    private String linkedin;
    private String twitter;
}
