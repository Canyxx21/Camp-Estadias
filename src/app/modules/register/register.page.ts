import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonCard, IonCardHeader, IonCardTitle, 
  IonCardContent, IonInput, IonButton, IonIcon 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { leafOutline, mailOutline, lockClosedOutline, personOutline, logInOutline, personAddOutline } from 'ionicons/icons';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonIcon, IonContent, IonCard, IonCardHeader, IonCardTitle,
    IonCardContent, IonInput, IonButton, CommonModule,
    FormsModule, ReactiveFormsModule
  ]
})
export class RegisterPage implements OnInit {
  registerForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    addIcons({ leafOutline, mailOutline, lockClosedOutline, personOutline, logInOutline, personAddOutline });
  }

  ngOnInit() {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { mismatch: true };
  }

  async onRegister() {
    if (this.registerForm.valid) {
      const { name, email, password } = this.registerForm.value;
      try {
        await this.authService.register(email, password, name);
        // AuthService ya hace logout automático, así que redirigimos al login
        this.router.navigate(['/login'], { replaceUrl: true });
      } catch (error: any) {
        console.error('Register error:', error);
        let message = 'Registration failed. Try again.';
        if (error.code === 'auth/email-already-in-use') {
          message = 'Email already in use.';
        }
        alert(message);
      }
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}