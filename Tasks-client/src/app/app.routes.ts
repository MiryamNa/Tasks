import { Routes } from '@angular/router';
import { LoggedInGuardService } from './services/logged-in-guard.service';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
     {
        path: 'home',
        loadComponent: () =>
          import('./home/home.component').then((m) => m.HomeComponent)
    },
    {
        path: 'main',
        loadComponent: () =>
          import('./main/main.component').then((m) => m.MainComponent),
        
         children:[
            {
                path: 'tasks',
                loadComponent: () =>
                import('./tasks/tasks.component').then((m) => m.TasksComponent),
            },
         ]
    },
    {
        path: 'login',
        loadComponent: () =>
          import('./login/login.component').then((m) => m.LoginComponent)
    },
    
];


