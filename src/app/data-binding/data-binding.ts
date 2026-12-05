import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  pageTitle = 'Data Binding Demo';
  skillName = 'Angular';
  level = 50;
  name = '';
  message = '';

  increase() {
    if (this.level < 100) {
      this.level += 10;
    }
  }

  decrease() {
    if (this.level > 0) {
      this.level -= 10;
    }
  }
}