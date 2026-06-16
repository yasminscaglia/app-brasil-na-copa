import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DatabaseService } from '../../services/database';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  standalone: false,
})
export class CadastroPage implements OnInit {

  nome: string = '';
  email: string = '';
  senha: string = '';
  confirmarSenha: string = '';

  constructor(private router: Router, private databaseService: DatabaseService) { }

  ngOnInit() { }

  async cadastrar() {
    if (!this.nome || !this.email || !this.senha) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    if (!this.validarEmail(this.email)) {
      alert('Por favor, insira um e-mail válido!');
      return;
    }

    if (this.senha !== this.confirmarSenha) {
      alert('As senhas não coincidem!');
      return;
    }

    const sucesso = await this.databaseService.cadastrarUsuario(this.nome, this.email, this.senha);

    if (sucesso) {
      alert('Conta criada com sucesso!');
      this.router.navigate(['/login']);
    } else {
      alert('Erro ao criar conta. E-mail já cadastrado!');
    }
  }

  validarEmail(email: string): boolean {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  }

  irParaLogin() {
    this.router.navigate(['/login']);
  }

}