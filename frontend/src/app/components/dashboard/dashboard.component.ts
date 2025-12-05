import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { PasswordService } from '../../services/password.service';
import { Password } from '../../models/password.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  passwords: Password[] = [];
  showForm = false;
  editMode = false;
  currentPassword: Password = { website: '', username: '', password: '' };
  error = '';
  success = '';

  constructor(
    private authService: AuthService,
    private passwordService: PasswordService
  ) { }

  ngOnInit(): void {
    this.loadPasswords();
  }

  loadPasswords(): void {
    this.passwordService.getPasswords().subscribe({
      next: (data) => this.passwords = data,
      error: (err) => this.error = 'Failed to load passwords'
    });
  }

  showAddForm(): void {
    this.showForm = true;
    this.editMode = false;
    this.currentPassword = { website: '', username: '', password: '' };
    this.error = '';
    this.success = '';
  }

  editPassword(password: Password): void {
    this.showForm = true;
    this.editMode = true;
    this.currentPassword = { ...password };
    this.error = '';
    this.success = '';
  }

  savePassword(): void {
    this.error = '';
    this.success = '';

    if (!this.currentPassword.website || !this.currentPassword.username || !this.currentPassword.password) {
      this.error = 'Please fill in all fields';
      return;
    }

    if (this.editMode && this.currentPassword._id) {
      this.passwordService.updatePassword(this.currentPassword._id, this.currentPassword)
        .subscribe({
          next: () => {
            this.success = 'Password updated successfully';
            this.loadPasswords();
            this.cancelForm();
          },
          error: (err) => this.error = 'Failed to update password'
        });
    } else {
      this.passwordService.addPassword(this.currentPassword)
        .subscribe({
          next: () => {
            this.success = 'Password added successfully';
            this.loadPasswords();
            this.cancelForm();
          },
          error: (err) => this.error = 'Failed to add password'
        });
    }
  }

  deletePassword(id: string): void {
    if (confirm('Are you sure you want to delete this password?')) {
      this.passwordService.deletePassword(id).subscribe({
        next: () => {
          this.success = 'Password deleted successfully';
          this.loadPasswords();
        },
        error: (err) => this.error = 'Failed to delete password'
      });
    }
  }

  cancelForm(): void {
    this.showForm = false;
    this.currentPassword = { website: '', username: '', password: '' };
  }

  logout(): void {
    this.authService.logout();
  }
}
