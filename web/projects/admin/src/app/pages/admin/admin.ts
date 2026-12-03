import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

export interface AdminStats {
  users: number
  claimsToday: number
}

@Component({
  imports: [RouterLink],
  selector: 'app-admin',
  styleUrl: './admin.scss',
  templateUrl: './admin.html',
})
export class Admin implements OnInit {
  private http = inject(HttpClient)
  private router = inject(Router)

  stats = signal<AdminStats | null>(null)
  loading = signal(true)
  error = signal<string | null>(null)

  ngOnInit(): void {
    this.http.get<AdminStats>('http://localhost:3000/admin/stats').subscribe({
      next: (s) => {
        this.stats.set(s)
        this.loading.set(false)
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false)
        if (err.status === 403) {
          this.router.navigate(['/forbidden'])
          return
        }
        this.error.set('Could not load stats please try again')
      }
    })
  }

}
