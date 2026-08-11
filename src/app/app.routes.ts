import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Search } from './search/search';
import { Cart } from './cart';
import { Cartcomp } from './cartcomp/cartcomp';

export const routes: Routes = [{
    path:'' , component:Home
},
  {
    path:'search' , component : Search
  },{
    path:'cart' , component : Cartcomp
  }
];
