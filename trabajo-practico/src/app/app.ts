import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Bienvenida } from './pages/bienvenida/bienvenida';
import { Error } from './pages/error/error';
import { Auth } from './pages/auth/auth';

@Component({
  selector: 'app-root', //nombre de la etiqueta que instancia el componente 
  imports: [RouterOutlet, FormsModule, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {}
// export class App {
//   nombre: string = "Kevin";
//   contador: number = 0;
//   mix: number | string = 0;

//   link: string = "https://google.com";


//   contar() {
//     this.contador++;
//   }
// }
// bindeo o binding 
// conectar el thml con el ccs

//{{}} -> variables TS al HTML

//[] -> variables TS a atributos HTML

//(eventos) -> funciones TS a atributos HTML

//bindeo doble -> [()]

// export class App {
//   protected readonly title = signal('trabajo-practico');
// }
