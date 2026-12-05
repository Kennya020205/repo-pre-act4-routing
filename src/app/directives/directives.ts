import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  showProjects = true;
  level = 'Beginner';

  projects = [
    { name: 'Inasal Finder', tech: 'Figma, HTML, CSS' },
    { name: 'Angular CV Application', tech: 'Angular, TypeScript, CSS' },
    { name: 'School Database Activity', tech: 'MongoDB, MongoDB Compass' }
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }
}