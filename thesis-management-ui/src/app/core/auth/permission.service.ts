import { Injectable } from '@angular/core';
import { RoleService } from './role.service';
import { Permission, PERMISSIONS_BY_ROLE } from './permissions';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  constructor(private roleService: RoleService) {}

  can(permission: Permission): boolean {
    const role = this.roleService.role;
    return PERMISSIONS_BY_ROLE[role].includes(permission);
  }
}