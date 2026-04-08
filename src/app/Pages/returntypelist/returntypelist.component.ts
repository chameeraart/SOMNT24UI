import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ReturnService } from '../../Services/return.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-returntypelist',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './returntypelist.component.html',
  styleUrls: ['./returntypelist.component.css']
})
export class ReturntypelistComponent implements OnInit {

  form!: FormGroup;
  data: any[] = [];
  allData: any[] = []; 

  constructor(private fb: FormBuilder, private returnService: ReturnService,private router: Router) {}

  ngOnInit(): void {
    this.initForm();
    this.loadData();
  }

  // Initialize Form
  initForm() {
    this.form = this.fb.group({
      returnType: [''],
      moduleCode: [''],
      description: [''],
      activeOnly: [true]
    });
  }

    loadData(){
    this.returnService.getAllReturns().subscribe(result=>{
      this.data = Object.assign([],result); 
       this.allData = Object.assign([],result); 
      console.log('this.data',this.data) 
    })
  }


    onResetForm() {
    this.form.reset({
      activeOnly: true
    });
    this.loadData();
  }

  // Actions
  onEdit(item: any) {
    console.log('Edit:', item);
    console.log(item.recID);
      this.router.navigate(['/returntype', item.recID]);
  }

  // returntypelist.component.ts
onDelete(id: any): void {
  console.log('id',id)
  this.returnService.deleteReturn(id).subscribe({
    next: () => {
      this.data = this.data.filter(x => x.recID !== id);
    },
    error: (err) => console.error('Delete failed', err)
  });
}

onSearch(): void {
  const { returnType, moduleCode, description, activeOnly } = this.form.value;

  this.data = this.allData.filter(item => {
    const matchReturn = !returnType ||
      (item.retnType ?? '').trim().toLowerCase().includes(returnType.trim().toLowerCase());

    const matchModule = !moduleCode ||
      (item.moduleCode ?? '').trim().toLowerCase().includes(moduleCode.trim().toLowerCase());

    const matchDesc = !description ||
      (item.description ?? '').trim().toLowerCase().includes(description.trim().toLowerCase());

    const isActive = (item.status ?? '').trim() === '1';
    const matchActive = !activeOnly || isActive;

    return matchReturn && matchModule && matchDesc && matchActive;
  });
}

  onNew() {
    console.log('New clicked');
  }

  onExit() {
    console.log('Exit clicked');
  }

}