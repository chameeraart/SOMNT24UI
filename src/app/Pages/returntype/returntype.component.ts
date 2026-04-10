import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReturnService } from '../../Services/return.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ParameterService } from '../../Services/parameter.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-return-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './returntype.component.html',
  styleUrls: ['./returntype.component.css'],
})
export class ReturnFormComponent implements OnInit {

  returnForm: FormGroup;
  itemId!: string;
  itemData: any = null;
  isLoading = true;
  categories: any[] = [];
  modules: any[] = [];

  constructor(
    private fb: FormBuilder,
    private returnService: ReturnService,
    private route: ActivatedRoute,
    private toastr: ToastrService,
    private parameterService: ParameterService,
    private Acrouter: Router
  ) {
    this.returnForm = this.fb.group({
      recId: [0],
      businessUnit: ['BU1'],
      moduleCode: [''],
      subModuleCode: [''],
      retnType: ['', [Validators.required, Validators.maxLength(2)]],
      description: ['', Validators.required],
      returnCategory: [''],
      subReturnCategory: [''],
      validation: ['No'],
      salableReturn: [false],
      deductFromSales: [false],
      active: [true],
      status: ['1'],
      createdBy: [''],
      lastUpdatedBy: [''],
      processingRequired: ['N'],
      timeStamp: [null],
      returnDeductionType: [''],
      validateReturnValue: ['']
    });
  }

  ngOnInit(): void {
    this.itemId = String(this.route.snapshot.paramMap.get('recID'));

    forkJoin({
      categories: this.parameterService.getCategory('LUCK'),
      modules: this.parameterService.getModule('LUCK')
    }).subscribe({
      next: ({ categories, modules }) => {
        // trim() fixes SQL char(x) trailing spaces
        this.categories = categories.map((item: any) => ({
          id: item.parameter?.trim(),
          name: item.parameterDescription?.trim()
        }));

        this.modules = modules.map((item: any) => ({
          id: item.parameter?.trim(),
          name: item.parameterDescription?.trim()
        }));

        if (this.itemId && this.itemId !== 'null' && this.itemId !== '0') {
        this.loadData(this.itemId);
        }
      },
      error: (err) => console.error('Failed to load dropdowns', err)
    });
  }

  loadData(id: string): void {
    this.isLoading = true;
    this.returnService.getReturn(id).subscribe({
      next: (data) => {
        this.itemData = data;
        this.isLoading = false;

        const selectedCategory = this.categories.find(
          c => c.id?.trim().toLowerCase() === data.returnCategory?.trim().toLowerCase()
        );

        const selectedModule = this.modules.find(
          c => c.id?.trim().toLowerCase() === data.moduleCode?.trim().toLowerCase()
        );

        setTimeout(() => {
          this.returnForm.patchValue({
            recId: data.recID,
            businessUnit: data.businessUnit,
            moduleCode: selectedModule?.id ?? '',
            subModuleCode: selectedModule?.name ?? '',
            retnType: data.retnType,
            description: data.description,
            returnCategory: selectedCategory?.id ?? '',
            subReturnCategory: selectedCategory?.name ?? '',
            validation: data.validation,
            salableReturn: data.salableReturn,
            deductFromSales: data.deductFromSales,
            active: data.status === '1',
            status: data.status,
            createdBy: data.createdBy,
            lastUpdatedBy: data.lastUpdatedBy,
            processingRequired: data.processingRequired,
            timeStamp: data.timeStamp,
            returnDeductionType: data.returnDeductionType,
            validateReturnValue: data.validateReturnValue
          });
        }, 0);
      },
      error: (err) => {
        console.error('Failed to load data', err);
        this.isLoading = false;
      }
    });
  }

  onCategoryChange(event: any): void {
    const selectedId = this.returnForm.get('returnCategory')?.value;
    const selectedCategory = this.categories.find(c => c.id === selectedId);

    this.returnForm.patchValue({
      subReturnCategory: selectedCategory?.name ?? ''
    });
  }

  onModuleChange(event: any): void {
    const selectedId = this.returnForm.get('moduleCode')?.value;
    const selectedModule = this.modules.find(c => c.id === selectedId);

    this.returnForm.patchValue({
      subModuleCode: selectedModule?.name ?? ''
    });
  }

  onSubmit(): void {
    if (this.returnForm.invalid) {
      this.returnForm.markAllAsTouched();
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const username = currentUser.userName || currentUser.username || currentUser.name;
    const formData = this.returnForm.value;

    const payload = {
      ...formData,
      retnType: formData.retnType,
      returnCategory: formData.returnCategory,
      status: formData.active ? '1' : '0',   
      createdBy: username,
      lastUpdatedBy: username
    };

    if (payload.recId && payload.recId > 0) {
      this.returnService.updateReturn(payload).subscribe({
        next: () => {
          this.toastr.success('Updated Successfully');
          this.onClear();
        },
        error: () => this.toastr.error('Error updating data')
      });
    } else {
      this.returnService.createReturn(payload).subscribe({
        next: () => {
          this.toastr.success('Saved Successfully');
          this.onClear();
        },
        error: () => this.toastr.error('Error saving data')
      });
    }
  }

  onClear(): void {
    this.returnForm.reset({
      recId: 0,
      businessUnit: 'BU1',
      processingRequired: 'N',
      status: '1',
      active: true,
      validation: 'No',
      salableReturn: false,
      deductFromSales: false,
      moduleCode: '',
      subModuleCode: '',
      retnType: '',
      description: '',
      returnCategory: '',
      subReturnCategory: '',
      returnDeductionType: '',
      validateReturnValue: '',
      createdBy: '',
      lastUpdatedBy: '',
      timeStamp: null
    });
  }

  onListPage(): void {
  this.Acrouter.navigate(['/returntypelist']);
}

  onMain() {
    this.Acrouter.navigate(['/main']);
  }
}