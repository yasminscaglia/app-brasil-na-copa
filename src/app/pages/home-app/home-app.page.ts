import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-app',
  templateUrl: './home-app.page.html',
  styleUrls: ['./home-app.page.scss'],
  standalone: false,
})
export class HomeAppPage implements OnInit {

  nomeUsuario: string = 'torcedor';

  constructor(private router: Router) { }

  ngOnInit() {
    const usuarioStr = localStorage.getItem('usuarioLogado');
    if (usuarioStr) {
      const usuario = JSON.parse(usuarioStr);
      this.nomeUsuario = usuario.nome.split(' ')[0];
    }
  }

  irPara(pagina: string) {
    this.router.navigate([pagina]);
  }

  sair() {
    localStorage.removeItem('usuarioLogado');
    this.router.navigate(['/login']);
  }

}