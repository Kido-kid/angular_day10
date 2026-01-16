import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProductsListComponent } from './products/products-list/products-list.component';

export const routes: Routes = [
    { path: 'home', component:HomeComponent},
    { path: 'about', component:AboutComponent},
    {
        path: 'products',
        loadChildren: ()=>
            import('./products/products.routes').then(m => m.productsRoutes)
    },
    { path: '', component:HomeComponent},
    { path: '**', component:HomeComponent}
];
