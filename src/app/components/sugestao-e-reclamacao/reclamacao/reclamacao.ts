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
  selector: 'app-reclamacao',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reclamacao.html',
  styleUrl: './reclamacao.css',
})
export class Reclamacao {

  applyForm: FormGroup;

  isSumbit = false;
  isLoading = false;
  hasMaliciousContent = false;

  showOutro = false;

  private apiUrl = 'https://teu-backend.com/api/reclamacao';

  private allowedArea = [
    'Site',
    'Atendimento',
    'Programas',
    'outro'
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {

    this.applyForm = this.fb.group({
      area: ['', Validators.required],
      email: ['', [Validators.email]],
      mensagem: ['', [Validators.required, Validators.minLength(10)]],
      aceite: [false, Validators.requiredTrue],
      outro: ['']
    });

    // controla "outro"
    this.applyForm.get('area')?.valueChanges.subscribe(value => {

      this.showOutro = value === 'outro';

      const outroControl = this.applyForm.get('outro');

      if (this.showOutro) {
        outroControl?.setValidators([Validators.required]);
      } else {
        outroControl?.clearValidators();
        outroControl?.setValue('');
      }

      outroControl?.updateValueAndValidity();
    });
  }

  // =========================
  // AREA VALIDATOR (opcional reforço)
  // =========================
  private areaValidator(control: any) {
    if (!control.value) return null;

    return this.allowedArea.includes(control.value)
      ? null
      : { invalidType: true };
  }

  // =========================
  // XSS
  // =========================
  private detectXss(text: string): boolean {

    if (!text) return false;

    const patterns = [
      /<script\b/i,
      /<\/script>/i,
      /javascript:/i,
      /on\w+=/i,
      /<iframe/i,
      /<svg/i,
      /<object/i,
      /<embed/i
    ];

    return patterns.some(p => p.test(text));
  }

  // =========================
  // SANITIZE
  // =========================
  private sanitize(text: string): string {
    return (text || '')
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

    if (this.applyForm.invalid) return;

    const data = this.applyForm.value;

    const hasXss =
      this.detectXss(data.email) ||
      this.detectXss(data.mensagem) ||
      this.detectXss(data.outro);

    if (hasXss) {

      this.hasMaliciousContent = true;

      Swal.fire({
        title: 'Conteúdo bloqueado',
        text: 'Texto suspeito detectado.',
        icon: 'error'
      });

      this.applyForm.reset();
      return;
    }

    const cleanData = {
      area: data.area,
      outro: this.showOutro ? this.sanitize(data.outro) : null,
      email: data.email?.trim() ? this.sanitize(data.email) : null,
      mensagem: this.sanitize(data.mensagem),
      aceite: data.aceite
    };

    this.isLoading = true;

    this.http.post(this.apiUrl, cleanData).subscribe({

      next: () => {

        this.isLoading = false;

        Swal.fire({
          title: 'Reclamação enviada!',
          icon: 'success'
        });

        this.applyForm.reset();
        this.isSumbit = false;
        this.showOutro = false;
      },

      error: () => {

        this.isLoading = false;

        Swal.fire({
          title: 'Erro no envio',
          icon: 'error'
        });

      }

    });
  }
}