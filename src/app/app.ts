import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { USERS } from '../fake_users';


@Component({
  selector: 'app-root',
  imports: [RouterOutle
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Project');
  users=USERS;
}
