import {Component, computed, inject, Signal, signal, WritableSignal} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {HttpErrorResponse} from "@angular/common/http";
import {AuthService} from "../../services/auth/auth-service";
import {Router} from "@angular/router";
import {Toast} from "@openng/optimus-ui/toast";
import {InputText} from "@openng/optimus-ui/inputtext";
import {Button} from "@openng/optimus-ui/button";
import {Card} from "@openng/optimus-ui/card";
import {Password} from "@openng/optimus-ui/password";
import {MessageService} from "@openng/optimus-ui/api";

@Component({
  selector: "app-login-view",
  imports: [FormsModule, Toast, Password, InputText, Button, Card, Card, Password],
  providers: [MessageService],
  templateUrl: "./login-view.component.html",
  host: {
    class: "w-full",
  },
})
export class LoginViewComponent {
  protected username: WritableSignal<string> = signal("");
  protected password: WritableSignal<string> = signal("");
  protected usernameEmpty: Signal<boolean> = computed(() => this.username().length === 0);
  protected passwordEmpty: Signal<boolean> = computed(() => this.password().length === 0);
  protected loading: WritableSignal<boolean> = signal(false);
  private readonly authService = inject(AuthService);
  private readonly messageService = inject(MessageService);
  private router = inject(Router);

  submit(event: Event): void {
    event.preventDefault();
    if (this.usernameEmpty() && this.passwordEmpty()) {
      return;
    }
    this.loading.set(true);
    this.authService.login(this.username(), this.password()).subscribe({
      next: (data) => {
        this.router.navigate(["/"]);
      },
      error: (err: HttpErrorResponse) => {
        this.messageService.add({
          severity: "error",
          summary: "Login fehlgeschlagen",
          detail: err.error.title ?? err.message,
        });
        this.loading.set(false);
      },
    });
  }
}
