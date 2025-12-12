import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { EvacuationCenter } from "./evacuation-center/evacuation-center";
import { ReliefDistribution } from "./relief-distribution/relief-distribution";
import { IncidentReport } from "./incident-report/incident-report";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EvacuationCenter, ReliefDistribution, IncidentReport],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('galanolab3');
}
