import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
   standalone: true,
})
export class FilterPipe implements PipeTransform {
  
 transform(items: string[], recherche: string): string[] {
    if (!items || !recherche) {
      return items;
    }
    return items.filter((item) =>
      item.toLowerCase().includes(recherche.toLowerCase())
    );
  }
}
