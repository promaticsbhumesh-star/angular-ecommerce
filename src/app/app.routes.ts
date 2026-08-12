import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Search } from './search/search';
import { Cart } from './cart';
import { Cartcomp } from './cartcomp/cartcomp';
// import { Product } from './product/product';

export const routes: Routes = [{
    path:'' ,  loadComponent:()=>import('./home/home').then(m=>m.Home)
},
  {
    path:'search' , loadComponent:()=>import('./search/search').then(m=>m.Search)
  },{
    path:'cart' , loadComponent:()=>import('./cartcomp/cartcomp').then(m=>m.Cartcomp)
  },{
    path:'product' , loadComponent:()=>import('./product/product').then(m=>m.selProduct)
  }
];
