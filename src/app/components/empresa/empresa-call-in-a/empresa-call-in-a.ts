import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-empresa-call-in-a',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './empresa-call-in-a.html',
  styleUrl: './empresa-call-in-a.css',
})
export class EmpresaCallInA {

  applyForm: FormGroup;

  isSumbit = false;
  hasMaliciousContent = false;
  isLoading = false;

  // 🔴 TROCA PELA TUA API
  private apiUrl = 'https://teu-backend.com/api/empresa';

  // =========================
  // FUNCIONÁRIOS VÁLIDOS
  // =========================
  private allowedfuncionarios = [
    '1-10',
    '11-50',
    '51-200',
    '201-500',
    '501-1000',
    '1001-5000',
    '5001-10000',
    '10001+'
  ];

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient
  ) {

    this.applyForm = this.formBuilder.group({

      name: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ\\s]+$')
      ]],

      email: ['', [
        Validators.required,
        Validators.email,
        this.corporateEmailValidator
      ]],

      telefone: ['', [
        Validators.required,
        Validators.pattern('^[0-9]+$')
      ]],

      empresa: ['', [
        Validators.required,
        Validators.minLength(3)
      ]],

      cargo: ['', [
        Validators.required,
        Validators.minLength(3)
      ]],

      funcionarios: ['', [
        Validators.required,
        this.funcionarioValidator.bind(this)
      ]],

      mensagem: ['', [
        Validators.required,
        Validators.minLength(10)
      ]],

      aceite: [false, Validators.requiredTrue]

    });

  }

  // =========================
  // EMAIL CORPORATIVO
  // =========================
  private corporateEmailValidator(control: any) {

    if (!control.value) return null;

    const blockedDomains = [
      'gmail.com',
      'hotmail.com',
      'outlook.com',
      'yahoo.com',
      'icloud.com',
      'live.com',
      'aol.com'
    ];

    const email = control.value.toLowerCase();

    const domain = email.split('@')[1];

    if (!domain) {
      return { invalidCorporateEmail: true };
    }

    return blockedDomains.includes(domain)
      ? { invalidCorporateEmail: true }
      : null;
  }

  // =========================
  // XSS DETECTION
  // =========================
  private detectXss(text: string): boolean {

    if (!text) return false;

    const patterns = [
      /<script\b/i,
      /<\/script>/i,
      /javascript:/i,
      /on\w+=/i,
      /<svg/i,
      /<iframe/i,
      /<object/i,
      /<embed/i,
      /data:text\/html/i
    ];

    return patterns.some(pattern => pattern.test(text));
  }

  // =========================
  // SANITIZAÇÃO
  // =========================
  private sanitize(text: string): string {

    if (!text) return '';

    return text
      .replace(/</g, '')
      .replace(/>/g, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+=/gi, '')
      .trim();
  }

  // =========================
  // VALIDATOR FUNCIONÁRIOS
  // =========================
  private funcionarioValidator(control: any) {

    if (!control.value) return null;

    const isValid =
      this.allowedfuncionarios.includes(control.value);

    return isValid
      ? null
      : { invalidService: true };
  }

  // =========================
  // SUBMIT
  // =========================
  submiteForm() {

    this.isSumbit = true;
    this.hasMaliciousContent = false;

    // FORM INVALID
    if (this.applyForm.invalid) {

      return;
    }

    const data = this.applyForm.value;

    // =========================
    // XSS CHECK
    // =========================
    const hasXss =
      this.detectXss(data.name) ||
      this.detectXss(data.email) ||
      this.detectXss(data.empresa) ||
      this.detectXss(data.cargo) ||
      this.detectXss(data.mensagem);

    if (hasXss) {

      this.hasMaliciousContent = true;

      Swal.fire({
        title: 'Conteúdo bloqueado',
        text: 'Foi detetado conteúdo suspeito no formulário.',
        icon: 'error',
        confirmButtonColor: '#cc0000'
      });

      this.applyForm.reset();

      return;
    }

    // =========================
    // CLEAN DATA
    // =========================
    const cleanData = {

      name: this.sanitize(data.name),

      email: this.sanitize(data.email),

      telefone: data.telefone,

      empresa: this.sanitize(data.empresa),

      cargo: this.sanitize(data.cargo),

      funcionarios: data.funcionarios,

      mensagem: this.sanitize(data.mensagem),

      aceite: data.aceite
    };

    // =========================
    // LOADING
    // =========================
    this.isLoading = true;

    // =========================
    // BACKEND CALL
    // =========================
    this.http.post(this.apiUrl, cleanData).subscribe({

      next: () => {

        this.isLoading = false;

        Swal.fire({
          title: 'Enviado com sucesso!',
          text: 'Recebemos a sua informação.',
          icon: 'success',
          confirmButtonColor: '#094268'
        });

        this.applyForm.reset();

        this.isSumbit = false;
      },

      error: (err) => {

        this.isLoading = false;

        Swal.fire({
          title: 'Erro no envio',
          text: 'Tente novamente mais tarde.',
          icon: 'error',
          confirmButtonColor: '#cc0000'
        });

        console.error('Erro backend:', err);
      }

    });

  }

}