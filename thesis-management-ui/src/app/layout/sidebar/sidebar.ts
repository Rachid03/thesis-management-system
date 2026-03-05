import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { AppRole, RoleService } from '../../core/auth/role.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatListModule, MatIconModule, MatMenuModule, MatButtonModule],
  templateUrl: './sidebar.html'
})
export class SidebarComponent {


constructor(private roleService: RoleService) {}
  get roleLabel(): AppRole {
    return this.roleService.role;
  }

  setRole(role: AppRole) {
    this.roleService.setRole(role);
  }

}