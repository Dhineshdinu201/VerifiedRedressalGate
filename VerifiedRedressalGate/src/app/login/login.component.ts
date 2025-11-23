import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { MatCardModule } from '@angular/material/card';
import {MatDividerModule} from '@angular/material/divider';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true,
  imports: [
    MatCardModule, 
    MatDividerModule,
    MatFormFieldModule,  // ← includes mat-error
    MatInputModule, 
    ReactiveFormsModule,
    CommonModule
  ]
})
export class LoginComponent {
  showDemoHint = true; // Show demo credentials (you can disable in real apps)
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      const isLoggedIn = this.authService.login(username, password);
      if (isLoggedIn) {
        this.router.navigate(['/public']);
      } else {
        alert('Invalid username or password!');
      }
    }
  }
}