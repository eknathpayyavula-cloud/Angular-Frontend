import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private getAllUrl = 'http://localhost:8080/api/all';
  private addUrl = 'http://localhost:8080/api/add';

  constructor(private http: HttpClient) {}

  // Get all products
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.getAllUrl);
  }

  // Add new product
  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.addUrl, product);
  }
}
