import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from "@angular/router";

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,       
    RouterLinkActive    
  ],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {

  constructor(private router: Router) {}


  logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}

}