import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AngularProj';
}


/*
1. This imports the Component decorator, which defines Angular component.
2. RouterOutlet is a directive that acts as placeholder where routed component will be displayed.
3. @Component - defines as component. 
1.  */