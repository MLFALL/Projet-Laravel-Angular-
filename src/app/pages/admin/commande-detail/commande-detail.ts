import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router'; // Importer ActivatedRoute
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { CommandeService } from '../../../services/commande';
import { Commande } from '../../../models/commande';

@Component({
  selector: 'app-commande-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './commande-detail.html',
  styleUrl: './commande-detail.scss'
})

export class CommandeDetailComponent implements OnInit {
   commande$: Observable<Commande> | undefined; // On l'utilisera plus tard

  constructor(
    private route: ActivatedRoute,
    private commandeService: CommandeService // On l'injectera plus tard
  ) { }

  ngOnInit(): void {
    // On utilise une approche réactive pour récupérer l'ID et appeler le service
    this.commande$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          return this.commandeService.getCommandeById(+id);
        }
        // Gérez le cas où il n'y a pas d'ID (retourner un observable vide ou une erreur)
        return new Observable();
      })
    );
  }
}
