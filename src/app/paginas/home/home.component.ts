import { Component } from '@angular/core';
import { Navbar } from '../../components/header/navbar/navbar';
import { SectionHeader } from '../../components/header/section-header/section-header';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, SectionHeader
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}