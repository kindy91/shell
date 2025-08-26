import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-microfrontend-container',
  imports: [RouterOutlet, MatCardModule],
  templateUrl: './microfrontend-container.html',
  styleUrl: './microfrontend-container.scss',
})
export class MicrofrontendContainer {}
