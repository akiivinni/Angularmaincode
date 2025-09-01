import { Component } from '@angular/core';
import { FooterComponent } from '../../components/commoncomponents/Footer/footer/footer.component';
import { HeaderComponent } from '../../components/commoncomponents/Header/header/header.component';
import { RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-layout',
  standalone:true,
  imports: [HeaderComponent, RouterOutlet,FooterComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

}
