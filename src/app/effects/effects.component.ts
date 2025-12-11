import { Component, effect, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-effects',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './effects.component.html',
  styleUrl: './effects.component.css'
})
export class EffectsComponent {

  username = signal("Rupesh Dahibhate")

  count = signal(0); // initial value
  // by default i want ke heading na dekhe 
  displayhead = false;

  // constructor call at the time of instance creation / call
  constructor() {

    effect(() => {
      console.log(this.username())

      if (this.count() == 2) {
        this.displayhead = true

        setTimeout(() => {
          this.displayhead=false;
          
        }, 2000);
      } else {
        this.displayhead = false
      }
    })

  }

  toggle() {
    // this.displayhead=!this.displayhead;
    this.count.set(this.count() + 1);
  }
}
