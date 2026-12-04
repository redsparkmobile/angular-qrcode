import * as _ from 'lodash';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'storeFilter'
})
export class StoreFilterPipe implements PipeTransform {

  transform(storeData: any, searchText: any): any {
    if (searchText == null) return storeData;
    
    return storeData.filter(function (store) {

      if (store.name != undefined) {
        var name = store.name.toLowerCase().indexOf(searchText.toLowerCase()) > -1;
      }
      if (store.address != undefined) {
        var address = store.address.toLowerCase().indexOf(searchText.toLowerCase()) > -1;
      }
      return name || address
    })

  }
}
