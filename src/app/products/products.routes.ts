import { Routes } from "@angular/router";
import { ProductsListComponent } from "./products-list/products-list.component";
import { ProductDetailsComponent } from "./product-details/product-details.component";


export const productsRoutes: Routes = [
    { path:'', component: ProductsListComponent},
    { path:':id', component: ProductDetailsComponent}
];