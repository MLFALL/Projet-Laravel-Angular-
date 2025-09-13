// DANS : src/app/layouts/public-layout/public-layout.component.ts

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // <-- 1. IMPORTER pour <router-outlet>
import { NavbarComponent } from './navbar/navbar'; // <-- 2. IMPORTER notre navbar

@Component({
  selector: 'app-public-layout',
  standalone: true, // <-- 3. S'ASSURER QU'IL EST STANDALONE
  imports: [
    RouterModule,     // <-- 4. AJOUTER DANS LES IMPORTS
    NavbarComponent   // <-- 5. AJOUTER LA NAVBAR DANS LES IMPORTS
  ],
  templateUrl: './public-layout.html',
  styleUrls: ['./public-layout.scss']
})
export class PublicLayoutComponent {
  constructor() { }
}
