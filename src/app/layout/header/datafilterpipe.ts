import * as _ from 'lodash';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dataFilter'
})
export class StoreDataFilterPipe implements PipeTransform {

  transform(customers: any, searchText: any): any {
    if (searchText == null) return customers;

    return customers.filter(function (customer) {

      if (customer.name != undefined) {
        var name_search = customer.name.toLowerCase().indexOf(searchText.toLowerCase()) > -1;
      }
      if (customer.address != undefined) {
        var address = customer.address.toLowerCase().indexOf(searchText.toLowerCase()) > -1;
      }
      return name_search || address
    })

  }
}
