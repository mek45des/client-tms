import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  errorMessage = '';
  loading = false;

  async login() {
    this.errorMessage = '';
    this.loading = true;

    try {
      await this.authService.login({
        email: this.email,
        password: this.password
      });

      this.router.navigate(['/dashboard']);

    } catch (error) {
      this.errorMessage = 'Invalid email or password.';
    } finally {
      this.loading = false;
    }
  }
  goToRegister(): void {
        this.router.navigate(['/register']);
    }
}