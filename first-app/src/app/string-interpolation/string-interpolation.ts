import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-string-interpolation',
  styleUrl: './string-interpolation.css',
  templateUrl: './string-interpolation.html',
})
export class StringInterpolation {

   data1= "hello i am Manuel";

   data2 = "hi, here is Sandy";

   dataFunction() {
     return this.data2;
   }

   dataFun = (requestData:DataResponse) => {
     const {id, name} =requestData;
           return `Hello I am ${name} and my id is ${id}`;
   }

}


interface DataResponse {
  id:number;
  name:string;
}
