import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
private auth = inject(AuthService);
private router = inject(Router);

login(){
  this.auth.isLoggedIn();
  this.router.navigate(['/peliculas'])
}
}
