import { Component, OnInit, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.css'
})
export class ProjectDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);
  
  project?: Project;
  selectedImage = signal<string>('');

  constructor() {
    // Re-evaluate project if data changes (useful for live preview)
    effect(() => {
      const id = this.route.snapshot.paramMap.get('id');
      if (id && this.dataService.portfolioData()) {
        this.project = this.dataService.getProjectById(id);
        if (this.project && !this.selectedImage()) {
          this.selectedImage.set(this.project.images[0]);
        }
      }
    });
  }

  ngOnInit() {}

  selectImage(img: string) {
    this.selectedImage.set(img);
  }
}
