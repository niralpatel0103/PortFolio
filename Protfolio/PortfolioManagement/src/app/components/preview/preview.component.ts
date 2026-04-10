import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="full-screen-preview">
      <iframe src="http://localhost:4200" frameborder="0"></iframe>
    </div>
  `,
  styles: [`
    .full-screen-preview {
      width: 100vw;
      height: calc(100vh - 64px);
      background: #060608;
      overflow: hidden;
    }
    iframe {
      width: 100%;
      height: 100%;
      border: none;
    }
  `]
})
export class PreviewComponent {}
