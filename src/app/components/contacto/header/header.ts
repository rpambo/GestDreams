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
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  applyForm: FormGroup;

  isSumbit = false;
  isLoading = false;
  hasMaliciousContent = false;

  // 🔴 TROCA PELA TUA API
  private apiUrl = 'https://teu-backend.com/api/contacto';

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
        Validators.pattern('^[0-9()+\\s-]+$')
      ]],

      assunto: ['', [
        Validators.required,
        Validators.minLength(5)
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
  // SUBMIT
  // =========================
  submiteForm() {

    this.isSumbit = true;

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
      this.detectXss(data.assunto) ||
      this.detectXss(data.mensagem);

    if (hasXss) {

      this.hasMaliciousContent = true;

      Swal.fire({
        title: 'Conteúdo bloqueado',
        text: 'Foi detetado conteúdo suspeito.',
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

      telefone: this.sanitize(data.telefone),

      assunto: this.sanitize(data.assunto),

      mensagem: this.sanitize(data.mensagem),

      aceite: data.aceite

    };

    // =========================
    // LOADING
    // =========================
    this.isLoading = true;

    // =========================
    // BACKEND
    // =========================
    this.http.post(this.apiUrl, cleanData).subscribe({

      next: () => {

        this.isLoading = false;

        Swal.fire({
          title: 'Mensagem enviada!',
          text: 'Entraremos em contacto brevemente.',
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

        console.error(err);
      }

    });

  }

}