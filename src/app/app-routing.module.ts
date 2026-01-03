import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomepageComponent } from './site/homepage/homepage.component';
import { LoginComponent } from './site/login/login.component';
import { PokedexComponent } from './site/pokedex/pokedex.component';
import { ProfileComponent } from './site/profile/profile.component';
import { RegisterComponent } from './site/register/register.component';
import { YoutubeComponent } from './site/youtube/youtube.component';
import { SviluppoBEComponent } from './sviluppo-be/sviluppo-be.component';

const routes: Routes = [
  { path: "pokeApp/login", component: LoginComponent },
  { path: "pokeApp/register", component: RegisterComponent },
  { path: "", component: HomepageComponent },
  { path: "pokeApp/pokedex/it", component: PokedexComponent },
  { path: "pokeApp/profile/it/:username", component: ProfileComponent },
  { path: "pokeApp/youtube/it", component: YoutubeComponent },


  //DEBUG_ZONE
  { path: "debug", component: SviluppoBEComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
