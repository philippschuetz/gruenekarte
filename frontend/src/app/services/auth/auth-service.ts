import {computed, inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {tap} from 'rxjs';
import {JwtHelperService} from '@auth0/angular-jwt';

const TOKEN_KEY = "access_token";

interface JwtDecodedToken {
  sub: string;
  exp: number;
  iat: number;
  scope: string;
}

@Injectable({providedIn: "root"})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly jwtHelper = new JwtHelperService();
  private jwtDecoded = signal<JwtDecodedToken | null>(this.jwtHelper.decodeToken(this.getToken()!));
  public readonly isLoggedIn = computed(() => (this.jwtDecoded() !== null) && (!this.jwtHelper.isTokenExpired(this.getToken())));
  private readonly group = computed(() => this.jwtDecoded()?.sub ?? null);

  public getUser(): string | null {
    return this.group();
  }

  login(username: string, password: string) {
    return this.httpClient
      .post<{ accessToken: string; expiresInSeconds: number }>("/api/auth/login", {
        username,
        password
      })
      .pipe(
        tap(res => {
          localStorage.setItem(TOKEN_KEY, res.accessToken);
          this.jwtDecoded.set(this.jwtHelper.decodeToken(this.getToken()!));
        })
      );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    this.jwtDecoded.set(null);
    this.router.navigate(["/"]);
  }

  public getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }
}
