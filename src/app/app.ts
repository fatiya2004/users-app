import { Component } from '@angular/core';
import { Users } from './users/users';

@Component({
  imports: [Users],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
