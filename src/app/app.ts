import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from './services/product';
import { Product } from './models/products';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];

  searchText: string = "";

  cart: Product[] = [];

  // For Add Product Modal
  showAddForm: boolean = false;

  newProduct: Product = {
    id: 0,
    pname: "",
    description: "",
    price: "",
    added: ""
  };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  // Load all products
  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filteredProducts = data;
      }
    });
  }

  // Search functionality
  searchProducts() {
    const text = this.searchText.toLowerCase();

    this.filteredProducts = this.products.filter(p =>
      p.pname.toLowerCase().includes(text) ||
      p.description.toLowerCase().includes(text)
    );
  }

  // Add to cart
  addToCart(product: Product) {
    this.cart.push(product);
    alert(product.pname + ' added to cart!');
  }

  // Modal control
  openAddProduct() {
    this.showAddForm = true;
  }

  closeAddProduct() {
    this.showAddForm = false;
  }

  // Save new product to backend
  saveProduct() {
    this.productService.addProduct(this.newProduct).subscribe({
      next: () => {
        alert("Product added successfully!");
        this.showAddForm = false;
        this.loadProducts();

        this.newProduct = {
          id: 0,
          pname: "",
          description: "",
          price: "",
          added: ""
        };
      }
    });
  }

}
