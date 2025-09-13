import { Routes } from '@angular/router';
import { HomeLayoutComponent } from './layouts/home-layout/home-layout';
import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { authGuard } from './services/auth-guard';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout';
import { adminGuard } from './services/admin-guard';
import { UserListComponent } from './pages/admin/user-list/user-list';
import { UserEditComponent } from './pages/admin/user-edit/user-edit';
import { UserAddComponent } from './pages/admin/user-add/user-add';
import { ProductListComponent } from './pages/admin/product-list/product-list';
import { ProductAddComponent } from './pages/admin/product-add/product-add';
import { ProductEditComponent } from './pages/admin/product-edit/product-edit';
import { CommandeListComponent } from './pages/admin/commande-list/commande-list';
import { PromotionListComponent } from './pages/admin/promotion-list/promotion-list';
import { PromotionAddComponent } from './pages/admin/promotion-add/promotion-add';
import { PromotionEditComponent } from './pages/admin/promotion-edit/promotion-edit';
import { PackListComponent } from './pages/admin/pack-list/pack-list';
import { PackAddComponent } from './pages/admin/pack-add/pack-add';
import { PackEditComponent } from './pages/admin/pack-edit/pack-edit';

import { EmployeeLayoutComponent } from './layouts/employee-layout/employee-layout';
import { EmployeeDashboardComponent } from './pages/employee/dashboard/dashboard';
import { EmployeeGuard } from './guards/employee-guard';
import { EmployeeCommandeListComponent } from './pages/employee/commande-list/commande-list';
import { LivraisonListComponent } from './pages/employee/livraison-list/livraison-list';
import { CatalogueComponent } from './pages/public/catalogue/catalogue';
import { CartComponent } from './pages/public/cart/cart';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout';
import { CheckoutComponent } from './pages/public/checkout/checkout';
import { CommandeDetailComponent } from './pages/admin/commande-detail/commande-detail';
import { AccountLayoutComponent } from './layouts/account-layout/account-layout';
import { AccountOrdersComponent } from './pages/account/orders/orders';
import { AccountService } from './services/account';

export const routes: Routes = [
  // --- ROUTES PUBLIQUES ---
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
  {
    path: '', component: CatalogueComponent,
  },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'cart', component: CartComponent },
   { path: 'checkout', component: CheckoutComponent, canActivate: [authGuard] },

]
},

  // --- ROUTE DASHBOARD (pour tous les utilisateurs connectés) ---
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] 
  },

  {
    path: 'mon-compte',
    component: AccountLayoutComponent, // <-- UTILISER LE NOUVEAU LAYOUT
    canActivate: [authGuard],         // <-- PROTÉGER TOUTE LA SECTION
    children: [

       { path: 'commandes', component: AccountOrdersComponent },
       { path: '', redirectTo: 'commandes', pathMatch: 'full' }
      // Pour l'instant, on ne met rien ici.
      // On ajoutera les pages de commandes et de profil plus tard.
      // { path: '', component: AccountDashboardComponent },
      // { path: 'commandes', component: AccountOrdersComponent },
      // { path: 'profil', component: AccountProfileComponent },
    ]
  },

  // --- ROUTES D'ADMINISTRATION (protégées et avec layout dédié) ---
  {
    path: 'admin',
    component: AdminLayoutComponent, // Utilise le layout admin
    canActivate: [adminGuard],       // Protège tout le groupe
    children: [
      { path: 'users', component: UserListComponent },
      { path: 'users/new', component: UserAddComponent },
      { path: 'users/:id/edit', component: UserEditComponent },
      { path: 'products', component: ProductListComponent },
      { path: 'products/new', component: ProductAddComponent },
      { path: 'products/:id/edit', component: ProductEditComponent },
      { path: 'commandes', component: CommandeListComponent },
      { path: 'commandes/:id', component: CommandeDetailComponent },
      { path: 'promotions', component: PromotionListComponent },
      { path: 'promotions/new', component: PromotionAddComponent },
      { path: 'promotions/:id/edit', component: PromotionEditComponent },
      { path: 'packs', component: PackListComponent },
      { path: 'packs/new', component: PackAddComponent },
      { path: 'packs/:id/edit', component: PackEditComponent },
      // Redirige /admin vers /admin/users par défaut
      { path: '', redirectTo: 'users', pathMatch: 'full' }
    ]
  },

  {
    path: 'employee',
    component: EmployeeLayoutComponent, // Ce layout s'affichera pour toutes les routes enfants
    canActivate: [authGuard, EmployeeGuard], // Protège toute la section
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: EmployeeDashboardComponent },
      { path: 'commandes', component: EmployeeCommandeListComponent },
      { path: 'livraisons', component: LivraisonListComponent },
      
    ]
  },

  // Route pour les URL inconnues
  { path: '**', redirectTo: '' }
];
