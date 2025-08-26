import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MicrofrontendContainer } from './microfrontend-container';

describe('MicrofrontendContainer', () => {
  let component: MicrofrontendContainer;
  let fixture: ComponentFixture<MicrofrontendContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MicrofrontendContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MicrofrontendContainer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
