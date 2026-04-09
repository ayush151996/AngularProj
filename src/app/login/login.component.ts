import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule], 
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  form: FormGroup;
  error: string = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['eve.holt@reqres.in'],
      password: ['cityslicka']
    });
  }

  login(){
    this.auth.login(this.form.value).subscribe({
      next: (res) => {
        console.log('Login Success:', res);
        this.router.navigate(['/user']);
      },
      error: (err) => {
        console.error('Login Failed:', err);
        this.error = 'Login Failed';
      }
    });
  }
}
