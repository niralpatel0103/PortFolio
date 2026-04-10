import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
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
export class DataService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  
  private apiUrl = 'http://localhost:8080/api/portfolio';
  private data = signal<PortfolioData | null>(null);
  readonly portfolioData = this.data.asReadonly();
  
  constructor() {
    this.loadData();
    this.setupPreviewListener();
  }

  private loadData() {
    this.http.get<PortfolioData>(this.apiUrl).subscribe({
      next: (val) => this.data.set(val),
      error: (err) => console.error('Failed to load API data:', err)
    });
  }

  private setupPreviewListener() {
    if (isPlatformBrowser(this.platformId)) {
      window.addEventListener('message', (event) => {
        // In a real app, you'd verify the origin here
        if (event.data && event.data.type === 'PORTFOLIO_PREVIEW_UPDATE') {
          console.log('🚀 Live Preview Update Received:', event.data.payload);
          this.data.set(event.data.payload);
        }
      });
    }
  }

  getProjectById(id: string): Project | undefined {
    return this.data()?.projects.find(p => p.id === id);
  }
}
