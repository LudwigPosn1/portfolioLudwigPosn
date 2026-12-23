import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; //Nécessaire pour utiliser le data-binding
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  // Injection de la dépendance
  private http = inject(HttpClient);

  currentYear: number = new Date().getFullYear();

  isLoading = signal(false);
  isSubmitted = signal(false);
  errorMessage = signal('');

  formData = {
    name: '',
    email: '',
    message: ''
  };

  private formspreeUrl = 'https://formspree.io/f/mvkrvbpk';

  onSubmit() {
    //Vérification des champs
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    this.isSubmitted.set(false);

    // Envoi de la requête POST vers l'API Formspree
    // .subscribe() permet d'écouter la réponse asynchrone (Observable)
    this.http.post(this.formspreeUrl, this.formData).subscribe({
      next: () => {
        // Succès => email envoyé
        this.isLoading.set(false);
        this.isSubmitted.set(true);
        this.formData = { name: '', email: '', message: '' } // On vide le formulaire
      },
      error: (err) => {
        // Erreur : problème réseau ou mauvais ID Formspree
        console.error('Erreur lors de l\'envoi :', err)
        this.isLoading.set(false);
        this.errorMessage.set('Une erreur est survenue lors de l\'envoi. Réessaie plus tard.');
      }
    });
  }
}
