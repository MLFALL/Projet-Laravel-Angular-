import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar';


@Component({
  selector: 'app-home-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './home-layout.html',
  styleUrl: './home-layout.scss'
})

export class HomeLayoutComponent { }
