import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppRole = 'PUBLIC' | 'DOCTORANT' | 'SUPERVISOR' | 'COMMITTEE_MEMBER' | 'ADMIN';

@Injectable({ providedIn: 'root' })
export class RoleService {
  private readonly KEY = 'demo_role';

  private roleSubject = new BehaviorSubject<AppRole>(this.loadRole());
  role$ = this.roleSubject.asObservable();

  get role(): AppRole {
    return this.roleSubject.value;
  }

  setRole(role: AppRole) {
    this.roleSubject.next(role);
    localStorage.setItem(this.KEY, role);
  }

  private loadRole(): AppRole {
    const saved = localStorage.getItem(this.KEY) as AppRole | null;
    return saved ?? 'PUBLIC';
  }
}