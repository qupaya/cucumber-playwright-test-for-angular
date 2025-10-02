import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly value = signal("")

  updateValue(v2: string) {
    this.value.update(v1 => v1 + v2);
  }
}
