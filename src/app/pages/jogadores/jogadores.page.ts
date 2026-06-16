import { Component, OnInit } from '@angular/core';

interface Jogador {
  nome: string;
  numero: number;
  posicao: string;
  clube: string;
}

@Component({
  selector: 'app-jogadores',
  templateUrl: './jogadores.page.html',
  styleUrls: ['./jogadores.page.scss'],
  standalone: false,
})
export class JogadoresPage implements OnInit {

  busca: string = '';
  posicaoSelecionada: string = 'todos';

  jogadores: Jogador[] = [
    { nome: 'Alisson Becker', numero: 1, posicao: 'Goleiro', clube: 'Liverpool' },
    { nome: 'Ederson', numero: 23, posicao: 'Goleiro', clube: 'Manchester City' },
    { nome: 'Marquinhos', numero: 4, posicao: 'Zagueiro', clube: 'PSG' },
    { nome: 'Léo Pereira', numero: 15, posicao: 'Zagueiro', clube: 'Flamengo' },
    { nome: 'Danilo', numero: 2, posicao: 'Zagueiro', clube: 'Juventus' },
    { nome: 'Casemiro', numero: 5, posicao: 'Meio-campista', clube: 'Manchester United' },
    { nome: 'Lucas Paquetá', numero: 10, posicao: 'Meio-campista', clube: 'West Ham' },
    { nome: 'Bruno Guimarães', numero: 8, posicao: 'Meio-campista', clube: 'Newcastle' },
    { nome: 'Vinícius Jr.', numero: 7, posicao: 'Atacante', clube: 'Real Madrid' },
    { nome: 'Endrick', numero: 19, posicao: 'Atacante', clube: 'Real Madrid' },
    { nome: 'Neymar Jr.', numero: 10, posicao: 'Atacante', clube: 'Santos' },
    { nome: 'Gabriel Martinelli', numero: 19, posicao: 'Atacante', clube: 'Arsenal' },
  ];

  jogadoresFiltrados: Jogador[] = [];

  constructor() {}

  ngOnInit() {
    this.jogadoresFiltrados = this.jogadores;
  }

  filtrar() {
    this.jogadoresFiltrados = this.jogadores.filter(j => {
      const nomeBate = j.nome.toLowerCase().includes(this.busca.toLowerCase());
      const posicaoBate = this.posicaoSelecionada === 'todos' || j.posicao === this.posicaoSelecionada;
      return nomeBate && posicaoBate;
    });
  }

}