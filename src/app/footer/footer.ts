
import { Component, input } from '@angular/core';

export interface Proficiency {
  category: string;
  level: string;
  description: string;
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  proficiencies = input<Proficiency[]>([]);
}
