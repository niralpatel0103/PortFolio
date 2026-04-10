package com.niralportfolio.niralportfolio.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "about")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class About {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(columnDefinition = "TEXT")
    private String vision;
    
    @Column(columnDefinition = "TEXT")
    private String additional;
}
