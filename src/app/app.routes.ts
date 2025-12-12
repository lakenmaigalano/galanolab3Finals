import { Routes } from '@angular/router';
import { IncidentReport } from './incident-report/incident-report';
import { EvacuationCenter } from './evacuation-center/evacuation-center';
import { ReliefDistribution } from './relief-distribution/relief-distribution';

export const routes: Routes = [
 {path: '', component: IncidentReport},
{path: 'Evacuation', component: EvacuationCenter},
{path: 'Relief', component: ReliefDistribution},

];