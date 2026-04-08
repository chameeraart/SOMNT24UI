import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReturnService } from '../../Services/return.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { registerAppScopedDispatcher } from '@angular/core/primitives/event-dispatch';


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
  categories: any[] = [];
  subCategories: any[] = [];
  allSubCategories: any[] = []; 
  modules: any[] = [];
  submodules: any[] = [];
  allSubsubmodules: any[] = [];



  constructor(
    private fb: FormBuilder,
    private returnService: ReturnService,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {
        this.returnForm = this.fb.group({
          recId: [0],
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

          // HARD CODE REQUIRED FIELDS
          createdBy: [''],
          lastUpdatedBy: [''],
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


    //To Do Need Load Data Using Back End
    this.LoadHardcodedData();
    this.LoadHardcodedModuleData();
  }

loadData(id: string): void {
  this.isLoading = true;

  this.returnService.getReturn(id).subscribe({
    next: (data) => {
      this.itemData = data;
      this.isLoading = false;

      const selectedCategory = this.categories.find(
        c => c.id === (data.returnCategory?.id || data.returnCategory)
      );

     const selectedModule = this.modules.find(
          c => c.id === (data.moduleCode?.id ?? data.moduleCode)
        );

      this.returnForm.patchValue({
        recId: data.recID,
        businessUnit: data.businessUnit,
        moduleCode: selectedModule.id,
        subModuleCode: selectedModule.name,
        retnType: data.retnType,
        description: data.description,
        returnCategory: selectedCategory,

        subReturnCategory: selectedCategory.name,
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

    LoadHardcodedData() {
          this.categories = [
            { id: 'rd', name: 'Return Damaged Item' },
            { id: 'rw', name: 'Return Wrong Item' },
            { id: 'rn', name: 'Return Not Needed' }
          ];
        }

        
        LoadHardcodedModuleData() {
          this.modules = [
            { id: 'rt', name: 'Return Management' },
            { id: 'iv', name: 'Inventory Management' },
            { id: 'od', name: 'Order Processing' },
            { id: 'cs', name: 'Customer Management' },
            { id: 'ur', name: 'User Management' },
            { id: 'py', name: 'Payment Processing' },
            { id: 'rp', name: 'Reports & Analytics' },
            { id: 'st', name: 'System Settings' }
          ];
        }


            onCategoryChange(event: any) {
            const selectedCategory = this.returnForm.get('returnCategory')?.value;

            console.log('selectedCategory', selectedCategory);

            if (selectedCategory) {
              this.returnForm.patchValue({
                subReturnCategory: selectedCategory.name 
              });
            } else {
              this.returnForm.patchValue({
                subReturnCategory: ''
              });
            }
          }

              onModuleChange(event: any) {
                const selectedId = this.returnForm.get('moduleCode')?.value;

                const selectedmodule = this.modules.find(x => x.id == selectedId);

                if (selectedmodule) {
                  this.returnForm.patchValue({
                    subModuleCode: selectedmodule.name
                  });
                } else {
                  this.returnForm.patchValue({
                    subModuleCode: ''
                  });
                }
            }

  

  onSubmit() {
        if (this.returnForm.invalid) {
          this.returnForm.markAllAsTouched();
          return;
        }

const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

const username = currentUser.userName || currentUser.username || currentUser.name;


  const formData = this.returnForm.value;

  const payload = {
    ...formData,
    RetnType: formData.returnCategory?.id ,
    returnCategory:formData.returnCategory?.id,
     createdBy: username,
     lastUpdatedBy:username

  };


  if (payload.recId && payload.recId > 0) {
    this.returnService.updateReturn(payload).subscribe({
      next: () => {
        alert('Updated Successfully');
        this.onClear();
      },
      error: () => {
        alert('Error updating data');
      }
    });
  } else {
    this.returnService.createReturn(payload).subscribe({
      next: () => {
        alert('Saved Successfully');
        this.onClear();
      },
      error: () => {
        alert('Error saving data');
      }
    });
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