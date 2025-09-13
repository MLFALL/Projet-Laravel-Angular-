import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'storageUrl',
  standalone: true
})

export class StorageUrlPipe implements PipeTransform {

  private readonly baseUrl = 'http://127.0.0.1:8000/storage/';

  transform(value: string | null | undefined ): string {
    // Si la valeur est nulle ou vide, on renvoie une image par défaut
    if (!value) {
      return 'https://via.placeholder.com/150?text=No+Image';
    }
    // Sinon, on construit l'URL complète
    return this.baseUrl + value;
  }
}
