
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
})
export class DashboardLayoutComponent {
  authService = inject(AuthService);
  user = this.authService.currentUser;
  
  isSidebarOpen = signal(true);
  isProfileMenuOpen = signal(false);

  toggleSidebar() {
    this.isSidebarOpen.update(open => !open);
  }
  
  toggleProfileMenu() {
    this.isProfileMenuOpen.update(open => !open);
  }

  logout() {
    this.isProfileMenuOpen.set(false);
    this.authService.logout();
  }
}
