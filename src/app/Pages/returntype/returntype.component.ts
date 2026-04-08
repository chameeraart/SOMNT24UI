import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReturnService } from '../../Services/return.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-return-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './returntype.component.html',
  styleUrls: ['./returntype.component.css'],
})
export class ReturnFormComponent {

  returnForm: FormGroup;
  itemId!: string;
  itemData: any = null;
  isLoading = true;
  constructor(
    private fb: FormBuilder,
    private returnService: ReturnService,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {
        this.returnForm = this.fb.group({
          businessUnit: ['BU1'],

          moduleCode: [''],
          subModuleCode: [''],

          retnType: ['', Validators.required],
          description: ['', Validators.required],

          returnCategory: [''],
          subReturnCategory: [''],

          validation: ['No'],

          salableReturn: [false],
          deductFromSales: [false],
          active: [true],

          status: ['1'],

          // ✅ HARD CODE REQUIRED FIELDS
          createdBy: ['ADMIN'],
          lastUpdatedBy: ['ADMIN'],
          processingRequired: ['N'],

          timeStamp: [null], // will be ignored or handled by backend
          returnDeductionType: [''],
          validateReturnValue: ['']
        });
  }

    ngOnInit(): void {
    // Get the ID from the route
    this.itemId = String(this.route.snapshot.paramMap.get('recID'));
      console.log('this.itemId ',this.itemId )
    // Load data using the ID
    this.loadData(this.itemId);
  }

  loadData(id: string): void {
  this.isLoading = true;
  this.returnService.getReturn(id).subscribe({
    next: (data) => {
      this.itemData = data;
      this.isLoading = false;

      this.returnForm.patchValue({
        businessUnit: data.businessUnit,
        moduleCode: data.moduleCode,
        subModuleCode: data.subModuleCode,
        retnType: data.retnType,
        description: data.description,
        returnCategory: data.returnCategory,
        subReturnCategory: data.subReturnCategory,
        validation: data.validation,
        salableReturn: data.salableReturn,
        deductFromSales: data.deductFromSales,
        active: data.active,
        status: data.status,
        createdBy: data.createdBy,
        lastUpdatedBy: data.lastUpdatedBy,
        processingRequired: data.processingRequired,
        timeStamp: data.timeStamp,
        returnDeductionType: data.returnDeductionType,
        validateReturnValue: data.validateReturnValue
      });
    },
    error: (err) => {
      console.error('Failed to load data', err);
      this.isLoading = false;
    }
  });
}

  onSubmit() {
    if (this.returnForm.valid) {

      const formData = this.returnForm.value;
      console.log('data',formData)
      this.returnService.createReturn(formData).subscribe({
        next: (res) => {
          console.log('Saved successfully', res);
          alert('Saved Successfully');
          // this.toastr.success('Saved Successfully', 'Success');

          this.onClear(); // clear form after save
        },
        error: (err) => {
          console.error('Error:', err);
          alert('Error saving data ');
        }
      });

    } else {
      this.returnForm.markAllAsTouched();
    }
  }


  onClear() {
    this.returnForm.reset({
      businessUnit: 'BU1',
      processingRequired: 'No',
      status: '1'
    });
  }
}