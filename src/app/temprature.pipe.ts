import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temprature',
  standalone: true
})
export class TempraturePipe implements PipeTransform {

  transform(value: string|number, ...args: any[]){
    let val:number;
    if(typeof value === 'string'){
      val = parseFloat(value);
    } else {
      val = value;
    }
    const outputTemp = val * 9/5 + 32;
    return `${outputTemp} °F`;
  }

}
