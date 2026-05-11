import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { Auth } from '../../serveis/auth';

@Component({
  selector: 'app-login',

  standalone: true,

  imports: [FormsModule, CommonModule],

  templateUrl: './login.html',

  styleUrl: './login.css'
})

export class Login {

  email = '';

  contrasenya = '';

  error = '';

  constructor(
    private authService: Auth,
    private router: Router
  ) {}

  iniciarSessio() {

    const correcte = this.authService.login(
      this.email,
      this.contrasenya
    );

    if (correcte) {

      this.router.navigate(['/preferits']);

    } else {

      this.error = 'Credencials incorrectes';

    }

  }

}