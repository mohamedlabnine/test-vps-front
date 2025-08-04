import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category, Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CommonModule, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgIf,
    NgFor
  ],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
  encapsulation: ViewEncapsulation.None
})


export class ProductComponent implements OnInit {
  productForm!: FormGroup;
  selectedFile: File | null = null;
  products: Product[] = [];
  categories = Object.values(Category);

  constructor(private fb: FormBuilder, private productService: ProductService) { }

  ngOnInit(): void {
    this.productForm = this.fb.group({
      id: [null],
      nom: ['', Validators.required],
      prix: [0, [Validators.required, Validators.min(1)]],
      categorie: [Category.INFO, Validators.required],
      reference: [''],
      matricule: [''],
      dateExpiration: ['']
    });

    this.fetchProducts();
  }

  fetchProducts() {
    this.productService.getAll().subscribe(data => this.products = data);
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit() {
    if (this.productForm.invalid) return;

    const formData = new FormData();
    formData.append('product', new Blob([JSON.stringify(this.productForm.value)], { type: 'application/json' }));
    if (this.selectedFile) formData.append('file', this.selectedFile);

    const id = this.productForm.value.id;
    const request = id
      ? this.productService.update(id, formData)
      : this.productService.create(formData);

    request.subscribe(() => {
      this.fetchProducts();
      this.resetForm();
    });
  }

  editProduct(product: Product) {
    this.productForm.patchValue(product);
  }

  deleteProduct(id: number) {
    this.productService.delete(id).subscribe(() => this.fetchProducts());
  }

  resetForm() {
    this.productForm.reset({ categorie: Category.INFO });
    this.selectedFile = null;
  }

  get downloadUrl() {
    return this.productService.downloadUrl.bind(this.productService);
  }
}
