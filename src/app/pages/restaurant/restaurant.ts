import * as _ from 'lodash';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'resFilter'
})
export class SpecialistFilterPipe implements PipeTransform {

    transform(specList: any, searchText: any): any {
        if (searchText == null) return specList;
        
        return specList.filter(function (res) {

            if (res.name != undefined) {
                var name = res.name.toLowerCase().indexOf(searchText.toLowerCase()) > -1;
            }

            return name 
            
        })

    }
}