import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IHomeData } from '../Model/IHomeData';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  router = inject(Router);

  HomeData: IHomeData = {
    title: "Hello, I'm Miri, a Full Stack Developer",
    name: 'Miri',
    phone: '',
    text: '',
    img: '/images/bg.jpg'
  };

  phone = '';

  click() {
        this.HomeData.text = "Languages & Frameworks: Java, C, C++, HTML, JS, TS, React, Angular, NodeJS";

  }

  click2() {
    this.HomeData.phone = '050-418-8863';
  }

  gotoTasks() {
    this.router.navigate(['/main/tasks']);
  }
}