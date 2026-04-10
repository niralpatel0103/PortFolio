package com.niralportfolio.niralportfolio;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.niralportfolio.niralportfolio.dto.PortfolioDataDTO;
import com.niralportfolio.niralportfolio.entity.*;
import com.niralportfolio.niralportfolio.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.io.File;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataMigrationRunner implements CommandLineRunner {

    private final ProfileRepository profileRepo;
    private final ProjectRepository projectRepo;
    private final SkillRepository skillRepo;
    private final AboutRepository aboutRepo;
    private final ExperienceRepository experienceRepo;
    private final ObjectMapper objectMapper;

    @Override
    public void run(String... args) throws Exception {
        if (profileRepo.count() > 0) {
            log.info("Database already populated. Skipping migration.");
            return;
        }

        log.info("Starting Data Migration from local JSON to Supabase...");
        
        // Path to the JSON file
        File jsonFile = new File("../../niral-portfolio/src/assets/data/portfolio-data.json");
        if (!jsonFile.exists()) {
            log.warn("Portfolio JSON file not found at: {}", jsonFile.getAbsolutePath());
            return;
        }

        PortfolioDataDTO data = objectMapper.readValue(jsonFile, PortfolioDataDTO.class);

        // 1. Migrate Profile
        Profile profile = Profile.builder()
                .name(data.getProfile().getName())
                .title(data.getProfile().getTitle())
                .description(data.getProfile().getDescription())
                .email(data.getProfile().getEmail())
                .resumeUrl(data.getProfile().getResume_url())
                .github(data.getProfile().getSocial().getGithub())
                .linkedin(data.getProfile().getSocial().getLinkedin())
                .twitter(data.getProfile().getSocial().getTwitter())
                .build();
        profileRepo.save(profile);

        // 2. Migrate About
        About about = data.getAbout();
        aboutRepo.save(about);

        // 3. Migrate Skills
        for (int i = 0; i < data.getSkills().size(); i++) {
            PortfolioDataDTO.SkillDTO sDto = data.getSkills().get(i);
            Skill skill = Skill.builder()
                    .category(sDto.getCategory())
                    .items(sDto.getItems())
                    .displayOrder(i)
                    .build();
            skillRepo.save(skill);
        }

        // 4. Migrate Experience
        experienceRepo.saveAll(data.getExperience());

        // 5. Migrate Projects
        projectRepo.saveAll(data.getProjects());

        log.info("Data Migration SUCCESSFUL!");
    }
}
