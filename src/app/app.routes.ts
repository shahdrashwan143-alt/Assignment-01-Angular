import { Routes } from '@angular/router';
import { AboutComponent } from './components/about/about.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
    {
        path:'',
        component:AboutComponent,
    },
    {
        path:'ABOUT',
        component:AboutComponent,
    },
    {
        path:'PORTFOLIO',
        component:PortfolioComponent,
    },
    {
        path:'CONTACT',
        component:ContactComponent,
    },
];
