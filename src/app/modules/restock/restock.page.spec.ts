import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RestockPage } from './restock.page';

describe('RestockPage', () => {
  let component: RestockPage;
  let fixture: ComponentFixture<RestockPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RestockPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
