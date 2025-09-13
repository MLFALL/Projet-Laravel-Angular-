import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// --- IMPORTEZ CES DEUX MODULES ---
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-account-layout',
   standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './account-layout.html',
  styleUrl: './account-layout.scss'
})
export class AccountLayoutComponent {

}
