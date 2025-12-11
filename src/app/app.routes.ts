import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { LoginComponent } from './login/login.component';
import { ContactusComponent } from './contactus/contactus.component';
import { AppComponent } from './app.component';
import { TableComponent } from './table/table.component';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { EffectsComponent } from './effects/effects.component';
import { ContextualVarComponent } from './contextual-var/contextual-var.component';
import { InterfaceComponent } from './interface/interface.component';
import { FromComponent } from './from/from.component';
import { TwoWayBindingComponent } from './two-way-binding/two-way-binding.component';
import { TodoListComponent } from './todo-list/todo-list.component';
import { DynamicStyleComponent } from './dynamic-style/dynamic-style.component';

export const routes: Routes = [
    {path:'' , component:HomeComponent},
    {path:'app' , component:AppComponent},
    {path:'about' , component:AboutComponent},
    {path:'login' , component:LoginComponent},
    {path:'contactus' , component:ContactusComponent},
    {path:'table' , component:TableComponent},
    {path:'effects', component:EffectsComponent},
    {path:'contextual-var', component:ContextualVarComponent},
    {path:'interface', component:InterfaceComponent},
    {path:'from', component:FromComponent},
    {path:'two-way-binding' , component:TwoWayBindingComponent},
    {path:'todo-list' , component:TodoListComponent},
    {path:'dynamic-style' , component:DynamicStyleComponent}

    

];
