import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavMenu } from '../shared/nav-menu/nav-menu';
import { Footer } from '../shared/footer/footer';
import { Socket } from 'ngx-socket-io';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavMenu, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit{
  private socket = inject(Socket);
  respuesta = 'Esperando click'
  ngOnInit(): void {
    this.socket.fromEvent('servidor-reponse').subscribe((data: any) =>{
      this.respuesta = data.mensaje;
    });
  }
  enviarPrueba(){
    this.socket.emit('Probar-conexion', {texo: '¡Hola desde Angular moderno!'});
    console.log("Estamos aqui");
  }
}
