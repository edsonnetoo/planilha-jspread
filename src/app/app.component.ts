import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlanilhaComponent } from "./planilha/planilha.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PlanilhaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'planilha-mdav';
}
