import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, registerRequest } from '../services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [FormsModule,],
    templateUrl: './register.html',
    styleUrl: './register.scss',
})
export class Register {
    private authService = inject(AuthService);
    private router = inject(Router);

    registerData: registerRequest = {
        email: '',
        FirstName: '',
        LastName: '',
        password: '',
        role: 'Student'
    };

    confirmPassword = '';

    errorMessage = '';
    successMessage = '';
    isLoading = false;

    async register(): Promise<void> {

        this.errorMessage = '';
        this.successMessage = '';

        if (
            !this.registerData.email ||
            !this.registerData.FirstName ||
            !this.registerData.LastName ||
            !this.registerData.password
        ) {
            this.errorMessage = 'Please fill in all required fields.';
            return;
        }

        if (this.registerData.password !== this.confirmPassword) {
            this.errorMessage = 'Passwords do not match.';
            return;
        }

        this.isLoading = true;

        try {

            await this.authService.register(this.registerData);

            this.successMessage =
                'Registration successful! You can now login.';

            setTimeout(() => {
                this.router.navigate(['/login']);
            }, 1500);

        } catch (error: any) {

            console.error(error);

            this.errorMessage =
                error?.error?.message ||
                'Registration failed. Please try again.';

        } finally {
            this.isLoading = false;
        }
    }

    goToLogin(): void {
        this.router.navigate(['/login']);
    }
}
