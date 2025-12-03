import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contactForm: FormGroup;
  isSubmitting = false;
  submitMessage = '';
  submitSuccess = false;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      const { name, email, message } = this.contactForm.value;

      // Formatear el mensaje para WhatsApp
      const whatsappMessage = `*Nuevo contacto desde Portfolio*%0A%0A*Nombre:* ${name}%0A*Email:* ${email}%0A*Mensaje:*%0A${message}`;

      // Tu número de WhatsApp (formato internacional sin +, sin espacios ni guiones)
      const whatsappNumber = '5491125241296';

      // Abrir WhatsApp con el mensaje prellenado
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
      window.open(whatsappUrl, '_blank');

      // Mostrar mensaje de éxito
      this.submitSuccess = true;
      this.submitMessage = '¡Redirigiendo a WhatsApp! Gracias por contactarme.';
      this.contactForm.reset();

      // Limpiar mensaje después de 5 segundos
      setTimeout(() => {
        this.submitMessage = '';
      }, 5000);
    }
  }
}
