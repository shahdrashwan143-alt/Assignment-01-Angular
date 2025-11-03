import { Component, signal } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AboutComponent } from './components/about/about.component';

import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { RouterOutlet } from '@angular/router';
import { PortfolioComponent } from './components/portfolio/portfolio.component';
@Component({
  selector: 'app-root',
  imports: [NavbarComponent,AboutComponent,PortfolioComponent,ContactComponent,FooterComponent,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
