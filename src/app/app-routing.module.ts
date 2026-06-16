import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'cadastro',
    loadChildren: () => import('./pages/cadastro/cadastro.module').then( m => m.CadastroPageModule)
  },
  {
    path: 'recuperar-senha',
    loadChildren: () => import('./pages/recuperar-senha/recuperar-senha.module').then( m => m.RecuperarSenhaPageModule)
  },
  {
    path: 'home-app',
    loadChildren: () => import('./pages/home-app/home-app.module').then( m => m.HomeAppPageModule)
  },
  {
    path: 'jogadores',
    loadChildren: () => import('./pages/jogadores/jogadores.module').then( m => m.JogadoresPageModule)
  },
  {
    path: 'jogos',
    loadChildren: () => import('./pages/jogos/jogos.module').then( m => m.JogosPageModule)
  },
  {
    path: 'grupos',
    loadChildren: () => import('./pages/grupos/grupos.module').then( m => m.GruposPageModule)
  },
  {
    path: 'bolao',
    loadChildren: () => import('./pages/bolao/bolao.module').then( m => m.BolaoPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }