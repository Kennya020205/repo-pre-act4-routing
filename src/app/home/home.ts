import { Component } from '@angular/core';
import { ProfileCard } from '../profile-card/profile-card';
import { Header } from '../header/header';
import { Skills } from '../skills/skills';
import { Footer, type Proficiency } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [Header, ProfileCard, Skills, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  fullName = 'Kendrick Neil Y. Aguarin';
  location = 'Angeles City, Pampanga';
  email = 'Kendrick.yalung@gmail.com';
  phone = '0969 113 6018';

  profile = 'I am a student interested in web development. I enjoy learning new technologies and building useful applications.';

  skills = [
    'HTML and CSS',
    'JavaScript',
    'TypeScript',
    'Angular',
    'Node.js and Express'
  ];

  proficiencies: Proficiency[] = [
    {
      category: 'HTML and CSS',
      level: 'Intermediate',
      description: 'Can create and style basic responsive web pages.'
    },
    {
      category: 'JavaScript',
      level: 'Beginner',
      description: 'Understanding variables, functions, and events.'
    },
    {
      category: 'TypeScript',
      level: 'Beginner',
      description: 'Learning types, interfaces, and classes.'
    },
    {
      category: 'Angular',
      level: 'Beginner',
      description: 'Learning components, inputs, outputs, and templates.'
    },
    {
      category: 'Node.js and Express',
      level: 'Beginner',
      description: 'Learning server-side JavaScript and basic web server applications.'
    }
  ];

  message = 'Click any skill above to select it.';

  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}