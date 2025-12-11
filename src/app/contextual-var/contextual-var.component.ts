import { Component } from '@angular/core';

@Component({
  selector: 'app-contextual-var',
  imports: [],
  templateUrl: './contextual-var.component.html',
  styleUrl: './contextual-var.component.css'
})
export class ContextualVarComponent {
  users = ['Anil', 'samant', 'sai', 'pravin']
}
