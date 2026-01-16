import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products = [
    { id: 1, name: 'Biscuit', price: 10, description: 'A crunchy snack perfect with tea.' },
    { id: 2, name: 'Chocolate', price: 25, description: 'Sweet and rich treat loved by all ages.' },
    { id: 3, name: 'Juice', price: 40, description: 'Refreshing fruit drink to energize your day.' }
  ];

  getAllProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }
}
