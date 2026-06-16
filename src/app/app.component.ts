import { Component, OnInit } from '@angular/core';
import { DatabaseService } from './services/database';
import { defineCustomElements as jeepSqlite } from 'jeep-sqlite/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {

  constructor(private databaseService: DatabaseService) {}

  async ngOnInit() {
    await jeepSqlite(window);
    await this.waitForJeepSqlite();
    await this.databaseService.inicializar();
  }

  private waitForJeepSqlite(): Promise<void> {
    return new Promise((resolve) => {
      const check = () => {
        const el = document.querySelector('jeep-sqlite');
        if (el) {
          resolve();
        } else {
          setTimeout(check, 100);
        }
      };
      check();
    });
  }

}