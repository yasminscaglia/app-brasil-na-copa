import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recuperar-senha',
  templateUrl: './recuperar-senha.page.html',
  styleUrls: ['./recuperar-senha.page.scss'],
  standalone: false,
})
export class RecuperarSenhaPage implements OnInit {

  email: string = '';

  constructor(private router: Router) {}

  ngOnInit() {}

  enviar() {
    if (!this.email) {
      alert('Por favor, informe seu e-mail!');
      return;
    }
    alert('Instruções enviadas para ' + this.email);
    this.router.navigate(['/login']);
  }

  irParaLogin() {
    this.router.navigate(['/login']);
  }

}