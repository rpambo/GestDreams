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
  selector: 'app-sugestao',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './sugestao.html',
  styleUrl: './sugestao.css',
})
export class Sugestao {

  applyForm: FormGroup;

  isSumbit = false;
  isLoading = false;
  hasMaliciousContent = false;

  private apiUrl = 'https://teu-backend.com/api/sugestao';

  private allowedSugestao = [
    'Sugestão',
    'Elogio'
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {

    this.applyForm = this.fb.group({
      tipo: ['', [
        Validators.required,
        this.tipoValidator.bind(this)
      ]],

      // EMAIL OPCIONAL
      email: ['', [
        Validators.email
      ]],

      mensagem: ['', [
        Validators.required,
        Validators.minLength(10)
      ]],

      aceite: [false, Validators.requiredTrue]
    });
  }

  // =========================
  // VALIDATOR TIPO
  // =========================
  private tipoValidator(control: any) {
    if (!control.value) return null;

    return this.allowedSugestao.includes(control.value)
      ? null
      : { invalidType: true };
  }

  // =========================
  // XSS CHECK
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

    return patterns.some(p => p.test(text));
  }

  // =========================
  // SANITIZE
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
    this.hasMaliciousContent = false;

    if (this.applyForm.invalid) {
      return;
    }

    const data = this.applyForm.value;

    // XSS CHECK
    const hasXss =
      this.detectXss(data.email) ||
      this.detectXss(data.mensagem);

    if (hasXss) {

      this.hasMaliciousContent = true;

      Swal.fire({
        title: 'Conteúdo bloqueado',
        text: 'Texto suspeito detectado no formulário.',
        icon: 'error',
        confirmButtonColor: '#cc0000'
      });

      this.applyForm.reset();
      return;
    }

    // CLEAN DATA
    const cleanData = {
      tipo: data.tipo,
      email: data.email?.trim() ? this.sanitize(data.email) : null,
      mensagem: this.sanitize(data.mensagem),
      aceite: data.aceite
    };

    // LOADING
    this.isLoading = true;

    // BACKEND
    this.http.post(this.apiUrl, cleanData).subscribe({

      next: () => {

        this.isLoading = false;

        Swal.fire({
          title: 'Enviado com sucesso!',
          text: 'Obrigado pelo seu feedback.',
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