import { Component } from '@angular/core';
import { CurrencyPipe,
  DatePipe, DecimalPipe, JsonPipe, KeyValuePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { StatusLabelPipe } from './status-label-pipe';
import { TruncatePipePipe } from './trncate-pipe-pipe';

@Component({
  imports: [
    TitleCasePipe,
    UpperCasePipe,
    DecimalPipe,
    PercentPipe,
    JsonPipe,
    SlicePipe,
    KeyValuePipe,
    StatusLabelPipe,
    TruncatePipePipe,
    CurrencyPipe,
    DatePipe,
  ],
  selector: 'app-books',
  styleUrl: './books.css',
  templateUrl: './books.html',
})
export class Books {
  //
  title: string = 'spring boot microservice';
  price: number = 250000;
  startDate = new Date('2026-01-15');
  rate: number = 0.75;

  student = {
    id: 1,
    name: 'Manuel',
    course: 'Computer Science',
    address: {
      city: 'Yangon',
      country: 'Myanmar',
    },
  };

  books: Book[] = [
    {
      id: 1,
      title: 'Spring Boot Microservices',
      price: 25000,
      status: 'available',
      createdAt: new Date('2026-01-15'),
    },
    {
      id: 2,
      title: 'Clean Code',
      price: 30000,
      status: 'borrowed',
      createdAt: new Date('2026-02-20'),
    },
    {
      id: 3,
      title: 'Java Design Patterns',
      price: 35000,
      status: 'reserved',
      createdAt: new Date('2026-03-10'),
    },
  ];

  //async
  //AsyncPipe သည် Observable သို့မဟုတ် Promise မှာ ရရှိလာတဲ့ နောက်ဆုံး Value ကို Template မှာ အသုံးပြုနိုင်အောင် လုပ်ပေးတဲ့ Pipe ဖြစ်ပါတယ်။

  status = 'available';
  description = 'dataBfdfffffffffffffffffffffff';
}


export interface Book {

  id: number;

  title: string;

  price: number;

  status: 'available' | 'borrowed' | 'reserved';

  createdAt: Date;

}
