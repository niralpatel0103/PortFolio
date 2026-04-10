import { Injectable, signal, inject, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Project } from '../models/project.model';

export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    description: string;
    email: string;
    resume_url: string;
    social: { github: string; linkedin: string; twitter: string; };
  };
  about: {
    vision: string;
    additional: string;
  };
  skills: Array<{ category: string; items: string[] }>;
  experience: Array<{ date: string; role: string; company: string; description: string }>;
  projects: Project[];
}

@Injectable({
  providedIn: 'root'
})
export class CmsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/portfolio';
  readonly data = signal<PortfolioData | null>(null);
  
  constructor() {
    this.loadData();
    
    // Automatically update preview whenever local data changes
    effect(() => {
      const currentData = this.data();
      if (currentData) {
        this.updatePreview(currentData);
      }
    });
  }

  loadData() {
    this.http.get<PortfolioData>(this.apiUrl).subscribe(val => {
      this.data.set(val);
    });
  }

  saveData() {
    const currentData = this.data();
    if (currentData) {
      this.http.post(this.apiUrl, currentData).subscribe({
        next: () => alert('Changes saved to Supabase via API!'),
        error: (err) => alert('Error saving: ' + err.message)
      });
    }
  }

  private updatePreview(data: PortfolioData) {
    const iframe = document.querySelector('iframe') as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage({
        type: 'PORTFOLIO_PREVIEW_UPDATE',
        payload: data
      }, 'http://localhost:4200'); // Ensure this matches your portfolio local port
    }
  }

  updateProfile(field: keyof PortfolioData['profile'], value: string) {
    const current = this.data();
    if (current) {
      this.data.set({
        ...current,
        profile: { ...current.profile, [field]: value }
      });
    }
  }

  // Force a signal refresh by creating a new object reference
  triggerUpdate() {
    const current = this.data();
    if (current) {
      this.data.set({ ...current });
    }
  }

  // Generic update method
  updateData(newData: PortfolioData) {
    this.data.set(newData);
  }
}
