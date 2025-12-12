import { Component, signal } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-evacuation-center',
  imports: [],
  templateUrl: './evacuation-center.html',
  styleUrl: './evacuation-center.css',
})
export class EvacuationCenter {
  title = signal('Evacuation Center');

centerName = signal('');
barangay = signal('');
capacity = signal('');
currentPopulation= signal('');
status= signal('');

  EvacuationCenter: any[] = [];

  constructor(private firestore: Firestore) {
  const EvacuationCenterCollection = collection(this.firestore, 'evacuation_centers');
  collectionData(EvacuationCenterCollection, { idField: 'id' })
  .subscribe(data => {
  this.EvacuationCenter = data; // Assign to array so Angular detects changes
  });
  }

  addRecord() {
    const centerName = this.centerName();
    const barangay = this.barangay();
    const capacity = this.capacity();
    const currentPopulation = this.currentPopulation();
    const status = this.status();


  if (centerName && barangay && capacity && currentPopulation && status ) {
    const ReliefDistributionCollection = collection(this.firestore, 'evacuation_centers');
    addDoc(ReliefDistributionCollection, { centerName, barangay, capacity, currentPopulation, status });
    this.centerName.set('');
    this.barangay.set('');
    this.capacity.set('');
    this.currentPopulation.set('');
    this.status.set('')
  }
  }

  deleteRecord(id: string) {
  const ReliefDistributionCollectionDoc = doc(this.firestore, `evacuation_centers/${id}`);
  deleteDoc(ReliefDistributionCollectionDoc);
  }

  updateRecord(id: string, newcenterName: string, newbarangay: string,capacity:  number , newcurrentPopulation: number, newstatus: string) {
  const ReliefDistributionCollectionDoc = doc(this.firestore, `evacuation_centers/${id}`);
  updateDoc(ReliefDistributionCollectionDoc, { centerName: newcenterName,  barangay: newbarangay, capacity: capacity, currentPopulation: newcurrentPopulation,  status: newstatus});
  }

}
