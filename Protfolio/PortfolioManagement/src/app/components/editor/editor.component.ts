import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CmsService } from '../../services/cms.service';

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.css'
})
export class EditorComponent {
  cms = inject(CmsService);
  activeTab = 'profile';

  // Helper to add/remove skills
  addSkill(categoryIndex: number) {
    const data = this.cms.data();
    if (data) {
      data.skills[categoryIndex].items.push('New Skill');
      this.cms.updateData({...data});
      this.cms.triggerUpdate();
    }
  }

  removeSkill(catIdx: number, itemIdx: number) {
    const data = this.cms.data();
    if (data) {
      data.skills[catIdx].items.splice(itemIdx, 1);
      this.cms.updateData({...data});
      this.cms.triggerUpdate();
    }
  }

  addProject() {
    const data = this.cms.data();
    if (data) {
      const newId = 'project-' + Date.now();
      data.projects.push({
        id: newId,
        title: 'New Project',
        description: 'Short description',
        fullDescription: 'Detailed description',
        tags: ['Angular'],
        icon: 'M12 19l9 2-9-18-9 18 9-2zm0 0v-8',
        isFeatured: false,
        color: 'var(--accent-primary)',
        scope: 'Web Development',
        role: 'Developer',
        timeline: '1 Month',
        images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000'],
        features: ['Implemented core auth', 'Built responsive dashboard']
      });
      this.cms.updateData({...data});
      this.cms.triggerUpdate();
    }
  }

  removeProject(index: number) {
    const data = this.cms.data();
    if (data && confirm('Are you sure you want to remove this project?')) {
      data.projects.splice(index, 1);
      this.cms.updateData({...data});
      this.cms.triggerUpdate();
    }
  }

  addExperience() {
    const data = this.cms.data();
    if (data) {
      data.experience.unshift({
        date: '',
        role: '',
        company: '',
        description: ''
      });
      this.cms.updateData({...data});
      this.cms.triggerUpdate();
    }
  }

  removeExperience(index: number) {
    const data = this.cms.data();
    if (data && confirm('Are you sure you want to remove this experience?')) {
      data.experience.splice(index, 1);
      this.cms.updateData({...data});
      this.cms.triggerUpdate();
    }
  }
}

