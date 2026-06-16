# 🇧🇷 Brasil na Copa

App mobile desenvolvido com **Ionic + Angular** para acompanhar a Seleção Brasileira na Copa do Mundo. O usuário pode visualizar jogadores, jogos e grupos, além de participar de um bolão fazendo palpites nos placares.

---

## 🚀 Tecnologias utilizadas

- [Ionic Framework](https://ionicframework.com/)
- [Angular](https://angular.io/)
- [TypeScript](https://www.typescriptlang.org/)
- [localStorage](https://developer.mozilla.org/pt-BR/docs/Web/API/Window/localStorage) (persistência de dados no navegador)
- [Capacitor](https://capacitorjs.com/)

---

## 📱 Telas

### Autenticação
- **Login** — acesso à conta com validação de e-mail e senha
- **Cadastro** — criação de nova conta com validação de e-mail e confirmação de senha
- **Recuperar Senha** — envio de instruções de redefinição de senha por e-mail

### Telas Principais
- **Home** — painel principal com saudação personalizada e próximo jogo do Brasil
- **Jogadores** — elenco da Seleção Brasileira com busca por nome e filtro por posição
- **Jogos** — partidas do Brasil com status de realizado ou agendado e placar
- **Grupos** — tabela de classificação dos grupos com indicação de classificados
- **Bolão** — palpites de placar por partida com histórico e sistema de pontuação

---

## 🏆 Sistema de Pontuação do Bolão

| Acerto | Pontos |
|--------|--------|
| Placar exato | 🎯 3 pontos |
| Vencedor correto | 👍 1 ponto |
| Resultado errado | ❌ 0 pontos |

---

## ♿ Acessibilidade

O app foi desenvolvido com atenção à acessibilidade, incluindo:

- Atributos `aria-label` em todos os elementos interativos
- `aria-hidden` em elementos decorativos
- `role` semântico nas seções e listas
- Textos alternativos descritivos para leitores de tela

---

## 🎨 Identidade Visual

O visual do app foi desenvolvido com as cores da bandeira brasileira:

- 🟢 Verde `#009c3b` — cor principal
- 🟡 Amarelo `#FFDF00` — destaques e bolão
- 🔵 Azul `#002776` — headers e títulos
- ⚪ Branco `#ffffff` — cards e formulários

---


## 📚 Contexto Acadêmico

Projeto desenvolvido para a disciplina de **Programação para Dispositivos Móveis** do curso de Análise e Desenvolvimento de Sistemas.

**Professor orientador:** Thiago Tomazella
