import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-products-list',
  imports: [RouterModule],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss'
})
export class ProductsListComponent {
  // products = [ 
  //   { id: 1, name: 'Biscuit', price: 10 }, 
  //   { id: 2, name: 'Chocolate', price: 25 }, 
  //   { id: 3, name: 'Soft Drink', price: 40 } 
  // ];
  private productService = inject(ProductService);

  products = this.productService.getAllProducts();

}
