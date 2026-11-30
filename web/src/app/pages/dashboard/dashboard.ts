import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../core/auth.service';
import { RouterLink } from '@angular/router';
import { HasRole } from '../../core/has-role';

@Component({
  imports: [JsonPipe, RouterLink, HasRole],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  auth = inject(AuthService)
  result = signal<unknown>(null)
  
  callMe() {
    this.auth.loadMe().subscribe(u => this.result.set(u))
  }
}
