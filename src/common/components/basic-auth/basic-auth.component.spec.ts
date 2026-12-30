import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';

import { BasicAuthComponent } from './basic-auth.component';

describe('BasicAuthComponent', () => {
  let component: BasicAuthComponent;
  let fixture: ComponentFixture<BasicAuthComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BasicAuthComponent],
      imports: [FormsModule, TranslateModule.forRoot()],
      providers: [{ provide: NgbActiveModal, useValue: { close: () => { }, dismiss: () => { } } }]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BasicAuthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the password as a masked password field', () => {
    const inputs = Array.from(fixture.nativeElement.querySelectorAll('input')) as HTMLInputElement[];
    const passwordInput = inputs.find(input => input.getAttribute('autocomplete') === 'current-password');
    expect(passwordInput).toBeTruthy();
    expect(passwordInput.type).toBe('password');
  });

  it('should render only the username as a plain text field', () => {
    const inputs = Array.from(fixture.nativeElement.querySelectorAll('input')) as HTMLInputElement[];
    const textInputs = inputs.filter(input => input.type === 'text');
    expect(textInputs.length).toBe(1);
    expect(textInputs[0].getAttribute('autocomplete')).toBe('username');
  });
});
