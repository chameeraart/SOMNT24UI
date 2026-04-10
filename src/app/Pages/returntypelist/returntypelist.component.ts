import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ReturnService } from '../../Services/return.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-returntypelist',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './returntypelist.component.html',
  styleUrls: ['./returntypelist.component.css'],
  encapsulation: ViewEncapsulation.None, 
})
export class ReturntypelistComponent implements OnInit {

  form!: FormGroup;
  data: any[] = [];
  allData: any[] = []; 

  constructor(private fb: FormBuilder, private returnService: ReturnService,private router: Router, private toastr: ToastrService) {}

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
    })
  }


    onResetForm() {
    this.form.reset({
      activeOnly: true
    });
    this.loadData();
  }

  onEdit(item: any) {
      this.router.navigate(['/returntype', item.recID]);
  }



onDelete(id: any): void {
  const confirmed = window.confirm('Are you sure you want to delete this record?');
  
  if (!confirmed) return;

  this.returnService.deleteReturn(id).subscribe({
    next: () => {
      this.data = this.data.filter(x => x.recID !== id);
      this.toastr.success('Record deleted successfully');
       this.loadData();
    },
    error: (err) => {
      console.error('Delete failed', err);
      this.toastr.error('Failed to delete record');
    }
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

onNew(): void {
  this.router.navigate(['/returntype']);
}

  onExit() {
    this.router.navigate(['/main']);
  }

}