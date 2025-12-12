import { Component, signal } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-relief-distribution',
  imports: [],
  templateUrl: './relief-distribution.html',
  styleUrl: './relief-distribution.css',
})
export class ReliefDistribution {
  title = signal('Relief Distribution');
date = signal<Date | null>(null);
barangay = signal('');
numberOfFamilies = signal<number | null>(null);
reliefItems = signal('');
distributedBy = signal('');

  ReliefDistribution: any[] = [];

  constructor(private firestore: Firestore) {
  const ReliefDistributionCollection = collection(this.firestore, 'relief_distribution');
  collectionData(ReliefDistributionCollection, { idField: 'id' })
  .subscribe(data => {
  this.ReliefDistribution = data; // Assign to array so Angular detects changes
  });
  }

  addRecord() {
    const date = this.date();
    const barangay = this.barangay();
    const numberOfFamilies = this.numberOfFamilies();
    const reliefItems = this.reliefItems();
    const distributedBy = this.distributedBy();


  if (date && barangay && numberOfFamilies && reliefItems && distributedBy ) {
    const ReliefDistributionCollection = collection(this.firestore, 'relief_distribution');
    addDoc(ReliefDistributionCollection, { date, barangay, numberOfFamilies, reliefItems, distributedBy });
    this.date.set(null);
    this.barangay.set('');
    this.numberOfFamilies.set(null);
    this.reliefItems.set('');
    this.distributedBy.set('')
  }
  }

  deleteRecord(id: string) {
  const ReliefDistributionCollectionDoc = doc(this.firestore, `relief_distribution/${id}`);
  deleteDoc(ReliefDistributionCollectionDoc);
  }

  updateRecord(id: string, newDate: string, newbarangay: string,  newnumberOfFamilies: string, newreliefItems: string, newdistributedBy: string) {
  const ReliefDistributionCollectionDoc = doc(this.firestore, `relief_distribution/${id}`);
  updateDoc(ReliefDistributionCollectionDoc, { date: newDate,  barangay: newbarangay, numberOfFamilies: newnumberOfFamilies, damageLevel: newreliefItems,  distributedBy: newdistributedBy});
  }
}


