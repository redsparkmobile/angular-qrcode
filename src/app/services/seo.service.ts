import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators'

@Injectable({
  providedIn: 'root'
})
export class SeoService {


  constructor(private title: Title,
    public meta: Meta,
    public router: Router,
    public activatedRoute: ActivatedRoute,
  ) {
  }

  set_mea() {
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.activatedRoute),
      map((route) => {
        while (route.firstChild) route = route.firstChild;
        return route;
      }),
      filter((route) => route.outlet === 'primary'),
      mergeMap((route) => route.data)
    )
      .subscribe((event) => {
        //console.log('event', event);
        if(event.name == "undefined" || event.name == null || event.name == undefined) {
          event.name = 'Limerr Qrcode'
        }
        var storeName = localStorage.getItem('store_name')
        if(storeName) {
          event.name = localStorage.getItem('store_name')
        }
        if (event.title == 'Store') {
          event.name = localStorage.getItem('businessName')
        }
        this.updateTitle(event['name']);
      });
  }

  updateTitle(title: string) {
    this.title.setTitle(title);
  }

  updateOgUrl(url: string) {
    this.meta.updateTag({ name: 'og:url', content: url })
  }

  updateDescription(desc: string) {
    this.meta.updateTag({ name: 'description', content: desc })
  }

  updateKeyWords(key: string) {
    this.meta.updateTag({ name: 'keywords', content: key })
  }


}
