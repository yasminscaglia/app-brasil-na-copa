import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  constructor() { }

  async inicializar() {
    console.log('Banco de dados inicializado!');
  }

  async cadastrarUsuario(nome: string, email: string, senha: string): Promise<boolean> {
    try {
      const usuarios = this.getUsuarios();
      const existe = usuarios.find((u: any) => u.email === email);
      if (existe) return false;

      usuarios.push({ id: Date.now(), nome, email, senha });
      localStorage.setItem('usuarios', JSON.stringify(usuarios));
      return true;
    } catch (e) {
      console.error('Erro ao cadastrar usuário:', e);
      return false;
    }
  }

  async buscarUsuario(email: string, senha: string): Promise<any> {
    try {
      const usuarios = this.getUsuarios();
      return usuarios.find((u: any) => u.email === email && u.senha === senha) || null;
    } catch (e) {
      console.error('Erro ao buscar usuário:', e);
      return null;
    }
  }

  async salvarPalpite(usuarioId: number, jogoId: number, golsBrasil: number, golsAdversario: number): Promise<boolean> {
    try {
      const palpites = this.getPalpites();
      const index = palpites.findIndex((p: any) => p.usuario_id === usuarioId && p.jogo_id === jogoId);

      if (index >= 0) {
        palpites[index] = { usuario_id: usuarioId, jogo_id: jogoId, gols_brasil: golsBrasil, gols_adversario: golsAdversario };
      } else {
        palpites.push({ usuario_id: usuarioId, jogo_id: jogoId, gols_brasil: golsBrasil, gols_adversario: golsAdversario });
      }

      localStorage.setItem('palpites', JSON.stringify(palpites));
      return true;
    } catch (e) {
      console.error('Erro ao salvar palpite:', e);
      return false;
    }
  }

  calcularPontos(golsBrasilPalpite: number, golsAdversarioPalpite: number, golsBrasilReal: number, golsAdversarioReal: number): number {
    if (golsBrasilPalpite === golsBrasilReal && golsAdversarioPalpite === golsAdversarioReal) {
      return 3;
    }

    const vencedorPalpite = golsBrasilPalpite > golsAdversarioPalpite ? 'brasil' :
      golsBrasilPalpite < golsAdversarioPalpite ? 'adversario' : 'empate';

    const vencedorReal = golsBrasilReal > golsAdversarioReal ? 'brasil' :
      golsBrasilReal < golsAdversarioReal ? 'adversario' : 'empate';

    if (vencedorPalpite === vencedorReal) {
      return 1;
    }

    return 0;
  }

  getPalpitesDoUsuario(usuarioId: number): any[] {
    const palpites = this.getPalpites();
    return palpites.filter((p: any) => p.usuario_id === usuarioId);
  }

  private getUsuarios(): any[] {
    const data = localStorage.getItem('usuarios');
    return data ? JSON.parse(data) : [];
  }

  private getPalpites(): any[] {
    const data = localStorage.getItem('palpites');
    return data ? JSON.parse(data) : [];
  }

}