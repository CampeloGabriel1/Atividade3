import { Component, OnInit } from '@angular/core';
import { EmailValidator, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Service } from '../service/service';

@Component({
  selector: 'app-formulario',
  standalone: false,
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit {
  formulario: FormGroup = new FormGroup({});
  mensagemSucesso: boolean = false;

  destinosDisponiveis: string[] = ['Paris', 'Nova York', 'Tóquio', 'Rio de Janeiro'];

  // Injetamos o FormBuilder e o Service no construtor
  constructor(private formBuilder: FormBuilder, private service: Service) {}

  ngOnInit(): void {
    this.initForm();
    this.loadSavedData();
    this.setupAutoSave();
  }

  private initForm(): void {
    this.formulario = this.formBuilder.group({
      destino: ['', Validators.required],
      dataIda: ['', Validators.required],
      dataVolta: ['', Validators.required],
      numeroPessoas: ['', [Validators.required, Validators.min(1), Validators.max(5)]],
      emailContato: ['', [Validators.required, Validators.email]],
    });
  }

  private loadSavedData(): void {
    const savedData = this.service.getFormData();
    if (savedData) {
      this.formulario.patchValue(savedData);
    }
  }

  private setupAutoSave(): void {
    this.formulario.valueChanges.subscribe((formData) => {
      this.service.saveFormData(formData);
    });
  }

  get controls() {
    return this.formulario.controls;
  }

  onSubmit() {
    if (this.formulario.valid) {
      console.log('Formulário enviado com sucesso!', this.formulario.value);
      this.service.clearFormData(); // Limpa os dados do localStorage após o envio
      this.formulario.reset(); // Reseta o formulário
      this.mensagemSucesso = true; // Mostra a mensagem de sucesso
      // Esconde a mensagem após 3 segundos
      setTimeout(() => {
        this.mensagemSucesso = false;
      }, 3000);
    } else {
      console.log('Formulário inválido. Por favor, verifique os campos.');
    }
  }
}
