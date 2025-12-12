import { Component, signal } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-incident-report',
  imports: [],
  templateUrl: './incident-report.html',
  styleUrl: './incident-report.css',
})
export class IncidentReport {
title = signal('Incident Report');

date = signal<Date | null>(null);
location = signal('');
incidentType = signal('');
damageLevel = signal('');
remarks = signal('');

  IncidentReport: any[] = [];

  constructor(private firestore: Firestore) {
  const IncidentReportCollection = collection(this.firestore, 'disaster_incidents');
  collectionData(IncidentReportCollection, { idField: 'id' })
  .subscribe(data => {
  this.IncidentReport = data; // Assign to array so Angular detects changes
  });
  }

  addRecord() {
    const date = this.date();
    const location = this.location();
    const incidentType = this.incidentType();
    const damageLevel = this.damageLevel();
    const remarks = this.remarks();


  if (date && location && incidentType && damageLevel && remarks ) {
    const IncidentReportCollection = collection(this.firestore, 'disaster_incidents');
    addDoc(IncidentReportCollection, { date, location, incidentType, damageLevel, remarks });
    this.date.set(null);
    this.location.set('');
    this.incidentType.set('');
    this.damageLevel.set('');
    this.remarks.set('')
  }
  }

  deleteRecord(id: string) {
  const IncidentReportCollectionDoc = doc(this.firestore, `disaster_incidents/${id}`);
  deleteDoc(IncidentReportCollectionDoc);
  }

  updateRecord(id: string, newDate: string, newlocation: string, newincidentType: string, newdamageLevel: string, newremarks: string) {
  const IncidentReportCollectionDoc = doc(this.firestore, `disaster_incidents/${id}`);
  updateDoc(IncidentReportCollectionDoc, { date: newDate,  location: newlocation, incidentType: newincidentType, damageLevel: newdamageLevel,  remarks: newremarks});
  }
}

