import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchFilter'
})
export class SearchFilterPipe implements PipeTransform {
transform(customers: any, searchText: any): any {
  if (searchText == null) return customers;

  return customers.filter(function (customer) {

    if (customer.name != undefined) {
      var name_search = customer.name.toLowerCase().indexOf(searchText.toLowerCase()) > -1;
    }
    
    return name_search
  })

}
}