import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterLink, RouterLinkActive } from '@angular/router';

import { Auth } from '../../serveis/auth';

@Component({
  selector: 'app-navbar',

  standalone: true,

  imports: [
    RouterLink,
    RouterLinkActive,
    CommonModule
  ],

  templateUrl: './navbar.html',

  styleUrl: './navbar.css'
})

export class Navbar {

  constructor(public authService: Auth) {}

  logout() {

    this.authService.logout();

  }

}