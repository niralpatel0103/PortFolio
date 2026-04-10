package com.niralportfolio.niralportfolio.controller;

import com.niralportfolio.niralportfolio.dto.PortfolioDataDTO;
import com.niralportfolio.niralportfolio.entity.*;
import com.niralportfolio.niralportfolio.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:4300"})
@RequiredArgsConstructor
public class PortfolioController {

    private final ProfileRepository profileRepo;
    private final ProjectRepository projectRepo;
    private final SkillRepository skillRepo;
    private final AboutRepository aboutRepo;
    private final ExperienceRepository experienceRepo;

    @GetMapping
    public PortfolioDataDTO getPortfolioData() {
        PortfolioDataDTO dto = new PortfolioDataDTO();
        
        // 1. Profile
        Profile profile = profileRepo.findAll().stream().findFirst().orElse(new Profile());
        PortfolioDataDTO.ProfileDTO pDto = new PortfolioDataDTO.ProfileDTO();
        pDto.setName(profile.getName());
        pDto.setTitle(profile.getTitle());
        pDto.setDescription(profile.getDescription());
        pDto.setEmail(profile.getEmail());
        pDto.setResume_url(profile.getResumeUrl());
        
        PortfolioDataDTO.SocialDTO sDto = new PortfolioDataDTO.SocialDTO();
        sDto.setGithub(profile.getGithub());
        sDto.setLinkedin(profile.getLinkedin());
        sDto.setTwitter(profile.getTwitter());
        pDto.setSocial(sDto);
        dto.setProfile(pDto);

        // 2. About
        dto.setAbout(aboutRepo.findAll().stream().findFirst().orElse(new About()));

        // 3. Skills
        dto.setSkills(skillRepo.findAllByOrderByDisplayOrderAsc().stream().map(s -> {
            PortfolioDataDTO.SkillDTO skDto = new PortfolioDataDTO.SkillDTO();
            skDto.setCategory(s.getCategory());
            skDto.setItems(s.getItems());
            return skDto;
        }).collect(Collectors.toList()));

        // 4. Experience
        dto.setExperience(experienceRepo.findAll());

        // 5. Projects
        dto.setProjects(projectRepo.findAll());

        return dto;
    }

    @PostMapping
    public void savePortfolioData(@RequestBody PortfolioDataDTO dto) {
        // Here we would implement saving logic back to the repositories
        // For brevity and to ensure a working prototype, we can implement clear/save 
        // OR individual upserts. 
        
        // Update Profile
        Profile profile = profileRepo.findAll().stream().findFirst().orElse(new Profile());
        profile.setName(dto.getProfile().getName());
        profile.setTitle(dto.getProfile().getTitle());
        profile.setDescription(dto.getProfile().getDescription());
        profile.setEmail(dto.getProfile().getEmail());
        profile.setResumeUrl(dto.getProfile().getResume_url());
        profile.setGithub(dto.getProfile().getSocial().getGithub());
        profile.setLinkedin(dto.getProfile().getSocial().getLinkedin());
        profile.setTwitter(dto.getProfile().getSocial().getTwitter());
        profileRepo.save(profile);

        // Update About
        About about = aboutRepo.findAll().stream().findFirst().orElse(new About());
        about.setVision(dto.getAbout().getVision());
        about.setAdditional(dto.getAbout().getAdditional());
        aboutRepo.save(about);

        // For list types (Projects, Skills, Exp), it's safer to use Upsert logic
        projectRepo.saveAll(dto.getProjects());
        
        // Similarly for Skills and Experience...
        // Note: For a real app, we'd handle deletion of removed items here too.
    }
}
