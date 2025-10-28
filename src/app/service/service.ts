import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Service {
  private readonly STORAGE_KEY = 'formData';

  saveFormData(data: any): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  }

  getFormData(): any {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  }

  clearFormData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}
