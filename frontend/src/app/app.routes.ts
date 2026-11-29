import {Routes} from "@angular/router";
import {LoginViewComponent} from './components/login-view/login-view.component';
import {MapViewComponent} from './components/map-view/map-view.component';

export const routes: Routes = [
  {
    path: "",
    component: MapViewComponent,
  },
  {
    path: "login",
    component: LoginViewComponent
  }
];
