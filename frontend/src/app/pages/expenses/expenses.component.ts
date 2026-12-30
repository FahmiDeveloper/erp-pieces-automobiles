import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expenses.component.html',
  styleUrl: './expenses.component.scss'
})
export class ExpensesComponent implements OnInit {
  expenses: any[] = [];
  form: any = { date: new Date().toISOString().slice(0,10), category:'Loyer', description:'', amount:0, paymentMethod:'ESPECES', reference:'' };
  showForm = false; editing:any=null; q='';
  constructor(private api: ApiService) {}
  ngOnInit(){ this.load(); }
  load(){ this.api.get<any[]>('/expenses').subscribe({ next: d => this.expenses = d || [] }); }
  filtered(){ const q=this.q.toLowerCase(); return this.expenses.filter(e => !q || [e.category,e.description,e.reference,e.paymentMethod].some(v => (v||'').toLowerCase().includes(q))); }
  openNew(){ this.editing=null; this.form={ date: new Date().toISOString().slice(0,10), category:'Loyer', description:'', amount:0, paymentMethod:'ESPECES', reference:'' }; this.showForm=true; }
  edit(e:any){ this.editing=e; this.form={...e}; this.showForm=true; }
  save(){ const req=this.editing? this.api.put(`/expenses/${this.editing.id}`,this.form): this.api.post('/expenses',this.form); req.subscribe({next:()=>{this.showForm=false; this.load();}}); }
  remove(e:any){ if(!confirm('Supprimer cette dépense ?')) return; this.api.delete(`/expenses/${e.id}`).subscribe({next:()=>this.load()}); }
  n(v:any){ return Number(v||0); }
  total(){ return this.filtered().reduce((s,e)=>s+this.n(e.amount),0); }
}
