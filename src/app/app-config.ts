
// Production

// export const appConfig = {
//     apiUrl: 'https://adminpos.limerr.co/api/mobile/v2',
//     clientId: 'merchant-redspark-uat',
//     mode: 'shop',
//     imgUrl: 'https://adminpos.limerr.co/public/',
//     apiUrlDecode: "https://adminpos.limerr.co/api/v2",
//     apiUrlEncode: "https://adminpos.limerr.co",
//     myRoutes: ['home', '', 'restaurant', 'checkout', 'address', 'profile', 'myorder', 'successful', 'orderdetail'],
//     CallBackUrl: "https://www.orders.limerr.co/checkout",
//     ErrorUrl: "https://www.orders.limerr.co/checkout",
// };

// Staging

export const appConfig = {
    apiUrl: 'https://stagingadminpos.limerr.co/api/mobile/v2',
    CallBackUrl: " https://www.staging-orders.limerr.co/checkout",
    ErrorUrl: " https://www.staging-orders.limerr.co/checkout",
    clientId: 'merchant-redspark-uat',
    mode:'shop',
    imgUrl: 'https://stagingadminpos.limerr.co/public/',
    apiUrlDecode : "https://stagingadminpos.limerr.co/api/v2",
    apiUrlEncode: "https://stagingadminpos.limerr.co",
    myRoutes : ['home','', 'orderdetail', 'restaurant','checkout','address','profile','myorder','successful', ]
};

// http://localhost:7080/laravel_projects/pos2
// https://kiosk.limerr.co/adminpos/api/v1

