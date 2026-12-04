import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { LocalService } from './local.service';
// import { Product } from '../classes/product';
// import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root'
})
export class Resolver implements Resolve<any> {

  public restInfo: any = {};
  restData: any = {};;

  constructor(
    private router: Router,
    private localService: LocalService
    // public productService: ProductService
  ) { }

  // Resolver
  async resolve(route: ActivatedRouteSnapshot): Promise<any> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    this.restData = this.localService.getJsonValue('restaurantData');
    var splitRstnm = this.restData.restaurant_name.split(" ", 2);
    var rest_url = (splitRstnm[0] + "_" + splitRstnm[1]).toLowerCase();
    var urlName = location.pathname
    //    var restData = JSON.parse( localStorage.getItem('restaurantData'));
    if (!this.restData) {
      this.router.navigateByUrl('/404', { skipLocationChange: true });
    } else {
      this.restInfo = this.restData;
    }
    // return this.service.getHero(route.paramMap.get('id'));
    // this.productService.getProductBySlug(route.params.slug).subscribe(product => {
    //   if(!product) { // When product is empty redirect 404
    //       this.router.navigateByUrl('/pages/404', {skipLocationChange: true});
    //   } else {
    //       this.product = product
    //   }
    // })
    return this.restInfo;
  }
}