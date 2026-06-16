import { Component, OnInit } from '@angular/core';
import { DatabaseService } from '../../services/database';

interface Palpite {
  adversario: string;
  bandeira: string;
  data: string;
  fase: string;
  golsBrasil: number;
  golsAdversario: number;
  jogoId: number;
  golsBrasilReal: number;
  golsAdversarioReal: number;
  realizado: boolean;
}

interface Historico {
  adversario: string;
  bandeira: string;
  data: string;
  golsBrasil: number;
  golsAdversario: number;
  golsBrasilReal: number;
  golsAdversarioReal: number;
  pontos: number | null;
  realizado: boolean;
}

@Component({
  selector: 'app-bolao',
  templateUrl: './bolao.page.html',
  styleUrls: ['./bolao.page.scss'],
  standalone: false,
})
export class BolaoPage implements OnInit {

  totalPontos: number = 0;

  palpites: Palpite[] = [
    { jogoId: 1, adversario: 'Marrocos', bandeira: '🇲🇦', data: '18 Jun · 15h00', fase: 'Grupo A', golsBrasil: 1, golsAdversario: 1, golsBrasilReal: 1, golsAdversarioReal: 1, realizado: true },
    { jogoId: 2, adversario: 'Haiti', bandeira: '🇭🇹', data: '22 Jun · 12h00', fase: 'Grupo A', golsBrasil: 0, golsAdversario: 0, golsBrasilReal: 0, golsAdversarioReal: 0, realizado: false },
    { jogoId: 3, adversario: 'Escócia', bandeira: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', data: '26 Jun · 16h00', fase: 'Grupo A', golsBrasil: 0, golsAdversario: 0, golsBrasilReal: 0, golsAdversarioReal: 0, realizado: false },
  ];

  historico: Historico[] = [];

  constructor(private databaseService: DatabaseService) { }

  ngOnInit() {
    this.carregarPalpitesSalvos();
  }

  carregarPalpitesSalvos() {
    const usuarioStr = localStorage.getItem('usuarioLogado');
    if (!usuarioStr) return;

    const usuario = JSON.parse(usuarioStr);
    const palpitesSalvos = this.databaseService.getPalpitesDoUsuario(usuario.id);

    for (const palpite of this.palpites) {
      const salvo = palpitesSalvos.find((p: any) => p.jogo_id === palpite.jogoId);
      if (salvo) {
        palpite.golsBrasil = salvo.gols_brasil;
        palpite.golsAdversario = salvo.gols_adversario;
      }
    }

    this.historico = palpitesSalvos.map((p: any) => {
      const jogo = this.palpites.find(j => j.jogoId === p.jogo_id);
      const pontos = jogo?.realizado ? this.databaseService.calcularPontos(
        p.gols_brasil, p.gols_adversario,
        jogo.golsBrasilReal, jogo.golsAdversarioReal
      ) : null;

      return {
        adversario: jogo?.adversario || 'Desconhecido',
        bandeira: jogo?.bandeira || '',
        data: jogo?.data || '',
        golsBrasil: p.gols_brasil,
        golsAdversario: p.gols_adversario,
        golsBrasilReal: jogo?.golsBrasilReal || 0,
        golsAdversarioReal: jogo?.golsAdversarioReal || 0,
        pontos: pontos,
        realizado: jogo?.realizado || false,
      };
    });

    this.totalPontos = this.historico.reduce((acc, h) => acc + (h.pontos || 0), 0);
  }

  async salvarPalpites() {
    const usuarioStr = localStorage.getItem('usuarioLogado');
    if (!usuarioStr) {
      alert('Você precisa estar logado para salvar palpites!');
      return;
    }

    const usuario = JSON.parse(usuarioStr);

    for (const palpite of this.palpites) {
      await this.databaseService.salvarPalpite(
        usuario.id,
        palpite.jogoId,
        palpite.golsBrasil,
        palpite.golsAdversario
      );
    }

    this.carregarPalpitesSalvos();
    alert('Palpites salvos com sucesso! Boa sorte! 🍀');
  }

}