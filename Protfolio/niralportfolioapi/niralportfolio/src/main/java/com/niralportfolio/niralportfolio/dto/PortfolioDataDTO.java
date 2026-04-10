package com.niralportfolio.niralportfolio.dto;

import lombok.Data;
import java.util.List;
import com.niralportfolio.niralportfolio.entity.*;

@Data
public class PortfolioDataDTO {
    private ProfileDTO profile;
    private About about;
    private List<SkillDTO> skills;
    private List<Experience> experience;
    private List<Project> projects;

    @Data
    public static class ProfileDTO {
        private String name;
        private String title;
        private String description;
        private String email;
        private String resume_url;
        private SocialDTO social;
    }

    @Data
    public static class SocialDTO {
        private String github;
        private String linkedin;
        private String twitter;
    }

    @Data
    public static class SkillDTO {
        private String category;
        private List<String> items;
    }
}
