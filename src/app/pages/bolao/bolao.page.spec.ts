import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BolaoPage } from './bolao.page';

describe('BolaoPage', () => {
  let component: BolaoPage;
  let fixture: ComponentFixture<BolaoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BolaoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
