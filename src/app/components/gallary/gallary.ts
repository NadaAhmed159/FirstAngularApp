import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-gallary',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './gallary.html',
  styleUrl: './gallary.css',
})
export class Gallary {}
