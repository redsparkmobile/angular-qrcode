import { StorageService } from './storage.services';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class LocalService {

    cartData = JSON.parse(localStorage.getItem('cartItems')) ? JSON.parse(localStorage.getItem('cartItems')) : [];
    constructor(private storageService: StorageService) {

    }
    // Set the json data to local storage
    setJsonValue(key: string, value: any) {
        this.storageService.secureStorage.setItem(key, value);
    }
    // Get the json value from local storage
    getJsonValue(key: string) {
        return this.storageService.secureStorage.getItem(key);
    }
    // Clear the local storage
    clearToken() {
        return this.storageService.secureStorage.clear();
    }

    clearParticularKey(key: string) {
        return this.storageService.secureStorage.removeItem(key);
    }

    setCartJsonValue(key: string, value: any) {
        // this.storageService.secureStorage.setItem(key, value);
        localStorage.setItem(key, value)
    }
    // Get the json value from local storage
    getCartJsonValue(key: string) {
        // return this.storageService.secureStorage.getItem(key);
        return localStorage.getItem(key)
    }

    getTotalQty() {
        var count = 0;
        this.cartData.forEach(element => {
            count = count + element.quantity;
            // qnt.push(element.quantity)
        });
        return count;
    }
    // Clear the local storage
    // clearCartToken() {
    //     return this.storageService.secureStorage.clear();
    // }
}