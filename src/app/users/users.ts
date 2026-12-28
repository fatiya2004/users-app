import { Component, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { UserService } from '../user';
import { User } from '../user.model';

@Component({
  selector: 'app-users',
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {
  private userService = inject(UserService);

  users = signal<User[]>([]);
  loading = signal(false);
  error = signal('');

  constructor() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading.set(true);
    this.error.set('');
    this.userService
      .getUsers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data) => this.users.set(data),
        error: () => this.error.set('Could not load the users'),
      });
  }
}
