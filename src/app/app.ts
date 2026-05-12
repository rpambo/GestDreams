import { Component, inject, OnInit } from '@angular/core';
import {
  Router,
  RouterOutlet,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError
} from '@angular/router';

import { Loading } from './services/loading';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit {

  protected title = 'gestdreams';

  private router = inject(Router);
  protected loading = inject(Loading);

  ngOnInit() {

    this.router.events.subscribe(event => {

      if (event instanceof NavigationStart) {
        this.loading.show();
      }

      if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {

        // delay opcional para evitar flicker
        setTimeout(() => {
          this.loading.hide();
        }, 500);

      }

    });

  }

}