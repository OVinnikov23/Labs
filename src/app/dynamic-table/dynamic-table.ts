import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Інтерфейс для типізації (не обов'язково, але корисно)
interface Product {
  name: string;
  category: string;
  price: number;
  stockCount: number;
}

@Component({
  selector: 'app-dynamic-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dynamic-table.html',
  styleUrls: ['./dynamic-table.css']
})
export class DynamicTableComponent {
  // Завдання 2: Масив об'єктів
  products: Product[] = [
    { name: 'Ноутбук', category: 'Електроніка', price: 1200, stockCount: 5 },
    { name: 'Мишка', category: 'Електроніка', price: 20, stockCount: 15 },
    { name: 'Клавіатура', category: 'Електроніка', price: 45, stockCount: 0 }, // Нульовий залишок
    { name: 'Монітор', category: 'Електроніка', price: 150, stockCount: 3 },
    { name: 'Навушники', category: 'Аксесуари', price: 80, stockCount: 10 },
    { name: 'USB кабель', category: 'Аксесуари', price: 10, stockCount: 0 }, // Нульовий залишок
    { name: 'Веб-камера', category: 'Електроніка', price: 60, stockCount: 2 }
  ];

  // Метод для визначення статусу ціни (для ngSwitch)
  // < 50 -> 'Low', 50-200 -> 'Medium', > 200 -> 'High'
  getPriceStatus(price: number): string {
    if (price < 50) return 'Low';
    if (price >= 50 && price <= 200) return 'Medium';
    return 'High';
  }
}