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

  username: string = '';
  userInitials: string = '';
  constructor(private router: Router) {}

  ngOnInit(): void {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.username = currentUser.userName || currentUser.username || currentUser.name || 'User';

    this.userInitials = this.username
      .split(' ')
      .map((n: string) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  
  }
  logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}

}