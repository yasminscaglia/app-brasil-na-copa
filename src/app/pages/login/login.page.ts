import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DatabaseService } from '../../services/database';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {

  email: string = '';
  senha: string = '';

  constructor(private router: Router, private databaseService: DatabaseService) { }

  ngOnInit() { }

  validarEmail(email: string): boolean {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  }

  async entrar() {
    if (!this.email || !this.senha) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    if (!this.validarEmail(this.email)) {
      alert('Por favor, insira um e-mail válido!');
      return;
    }

    const usuario = await this.databaseService.buscarUsuario(this.email, this.senha);

    if (usuario) {
      localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
      this.router.navigate(['/home-app']);
    } else {
      alert('E-mail ou senha incorretos!');
    }
  }

  irParaCadastro() {
    this.router.navigate(['/cadastro']);
  }

  irParaRecuperarSenha() {
    this.router.navigate(['/recuperar-senha']);
  }

}