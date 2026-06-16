import { Component, OnInit } from '@angular/core';

interface Jogo {
  adversario: string;
  bandeira: string;
  data: string;
  fase: string;
  realizado: boolean;
  golsBrasil: number;
  golsAdversario: number;
}

@Component({
  selector: 'app-jogos',
  templateUrl: './jogos.page.html',
  styleUrls: ['./jogos.page.scss'],
  standalone: false,
})
export class JogosPage implements OnInit {

  jogos: Jogo[] = [
    {
      adversario: 'Marrocos',
      bandeira: '🇲🇦',
      data: '13 Jun · 19h00',
      fase: 'Grupo A',
      realizado: true,
      golsBrasil: 1,
      golsAdversario: 1
    },
    {
      adversario: 'Haiti',
      bandeira: '🇭🇹',
      data: '19 Jun · 21h30',
      fase: 'Grupo A',
      realizado: false,
      golsBrasil: 0,
      golsAdversario: 0
    },
    {
      adversario: 'Escócia',
      bandeira: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
      data: '24 Jun · 19h00',
      fase: 'Grupo A',
      realizado: false,
      golsBrasil: 0,
      golsAdversario: 0
    },
  ];

  constructor() {}

  ngOnInit() {}

}