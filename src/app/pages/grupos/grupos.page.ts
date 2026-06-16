import { Component, OnInit } from '@angular/core';

interface Time {
  pais: string;
  bandeira: string;
  jogos: number;
  vitorias: number;
  pontos: number;
}

interface Grupo {
  nome: string;
  times: Time[];
}

@Component({
  selector: 'app-grupos',
  templateUrl: './grupos.page.html',
  styleUrls: ['./grupos.page.scss'],
  standalone: false,
})
export class GruposPage implements OnInit {

  grupos: Grupo[] = [
    {
      nome: 'Grupo A',
      times: [
        { pais: 'Brasil', bandeira: '🇧🇷', jogos: 2, vitorias: 2, pontos: 6 },
        { pais: 'Argentina', bandeira: '🇦🇷', jogos: 2, vitorias: 1, pontos: 4 },
        { pais: 'Costa Rica', bandeira: '🇨🇷', jogos: 2, vitorias: 0, pontos: 1 },
        { pais: 'Gana', bandeira: '🇬🇭', jogos: 2, vitorias: 0, pontos: 0 },
      ]
    },
    {
      nome: 'Grupo B',
      times: [
        { pais: 'França', bandeira: '🇫🇷', jogos: 2, vitorias: 2, pontos: 6 },
        { pais: 'Portugal', bandeira: '🇵🇹', jogos: 2, vitorias: 1, pontos: 3 },
        { pais: 'Marrocos', bandeira: '🇲🇦', jogos: 2, vitorias: 0, pontos: 1 },
        { pais: 'Croácia', bandeira: '🇭🇷', jogos: 2, vitorias: 0, pontos: 0 },
      ]
    },
    {
      nome: 'Grupo C',
      times: [
        { pais: 'Espanha', bandeira: '🇪🇸', jogos: 2, vitorias: 2, pontos: 6 },
        { pais: 'Alemanha', bandeira: '🇩🇪', jogos: 2, vitorias: 1, pontos: 3 },
        { pais: 'Japão', bandeira: '🇯🇵', jogos: 2, vitorias: 0, pontos: 1 },
        { pais: 'Costa do Marfim', bandeira: '🇨🇮', jogos: 2, vitorias: 0, pontos: 0 },
      ]
    },
  ];

  constructor() {}

  ngOnInit() {}

}