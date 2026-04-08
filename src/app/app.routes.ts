import { Routes } from '@angular/router';
import { MainComponent } from './Pages/main/main.component';

import { ReturntypelistComponent } from './Pages/returntypelist/returntypelist.component';
import { ReturnFormComponent } from './Pages/returntype/returntype.component';

export const routes: Routes = [
    {
    path: '',
    redirectTo: '/main',
    pathMatch: 'full'
  },
  {
    path: 'main',
    component: MainComponent
  },
  {
    path: 'returntype',
    component: ReturnFormComponent,
  },
  {
    path: 'returntypelist',
    component: ReturntypelistComponent
  },
  { path: 'returntype/:recID', 
    component: ReturnFormComponent 
  },
];
