import { AppComponent } from './app.component';
import { Routes } from '@angular/router';
import { FirstComponent } from './@components/first/first.component';
import { SecondComponent } from './second/second.component';
import { ThirdComponent } from './third/third.component';
import { Component } from '@angular/core';



export const routes: Routes = [
  {path:'first',component:FirstComponent},
  {path:'first/:name',component:FirstComponent},
  {path:'second',component:SecondComponent},
  {path:'second/:name2',component:SecondComponent},
  {path:'second',component:ThirdComponent},
  {path:'abc',redirectTo:'/first',pathMatch:'prefix'},
  {path:'**',component:AppComponent},
];
