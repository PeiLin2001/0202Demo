import { SecondComponent } from './second/second.component';
import { FirstComponent } from './@hwcom/first/first.component';
import { Routes} from '@angular/router';
import { AppComponent } from './app.component';
import { ChildAComponent } from './child-a/child-a.component';
import { FatherComponent } from './father/father.component';
import { ChildComponent } from './child/child.component';
import { ComponentAComponent } from './component-a/component-a.component';
import { ComponentBComponent } from './component-b/component-b.component';
import { BIGAComponent } from './biga/biga.component';
import { BIGBComponent } from './bigb/bigb.component';

export const routes: Routes = [
  {path:'first',component:FirstComponent,
    children:[{
      path:'child-a',component:ChildAComponent
    },]
  },
  {path:'second',component:SecondComponent},
  {path:'father',component:FatherComponent},
  {path:'child',component:ChildComponent},
  {path:'a',component:ComponentAComponent},
  {path:'b',component:ComponentBComponent},
  {path:'biga',component:BIGAComponent},
  {path:'bigbs',component:BIGBComponent},
  {path:'childa',component:ChildAComponent},
  {path:'**',component:AppComponent},
];
