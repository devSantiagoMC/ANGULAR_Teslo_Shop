import { Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment';

const baseUrl = environment.baseUrl;

@Pipe({
  name: 'productImage'
})

export class ProductImagePipe implements PipeTransform {
  transform(value: null | string | string[]): string {
    if(value === null){
      return './assetts/images/no-image.png';
    }
    if ( typeof value === 'string' ){
      if( value.startsWith('blob:') ) return value;
      return `${baseUrl}/files/product/${ value }`;
    }
    const image = value.at(0)
    if ( !image ){
      return './assetts/images/no-image.png';
    }
    return `${baseUrl}/files/product/${value.at(0)}`;
  }
}
