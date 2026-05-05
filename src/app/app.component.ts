import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  isScrolled = false;

  dishes: any[] = [];
  filteredDishes: any[] = [];
  selectedCategory: string = 'Todos';
  categories: string[] = ['Todos', 'Sushi', 'Ramen', 'Entradas'];
  galleryImages: string[] = [];
  testimonials: any[] = [];
  chefs: any[] = [];

  reservationForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService
  ) {
    this.reservationForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      date: ['', Validators.required],
      guests: [2, [Validators.required, Validators.min(1)]]
    });
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    const cursor = document.getElementById('custom-cursor');
    if (cursor) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('.menu-card')) {
        cursor.style.width = '50px';
        cursor.style.height = '50px';
        cursor.style.background = 'rgba(230, 57, 70, 0.1)';
      } else {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.background = 'transparent';
      }
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
    this.checkReveal();
    this.updateScrollProgress();
  }

  updateScrollProgress() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }
  }

  ngOnInit() {
    this.dishes = this.dataService.getDishes();
    this.filteredDishes = this.dishes;
    this.galleryImages = this.dataService.getGallery();
    this.testimonials = this.dataService.getTestimonials();
    this.chefs = this.dataService.getChefs();
    
    setTimeout(() => {
      this.checkReveal();
      document.body.classList.add('loaded');
    }, 1500);
  }

  checkReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const elementVisible = 150;
      if (elementTop < windowHeight - elementVisible) {
        el.classList.add('visible');
      }
    });
  }

  scrollTo(section: string) {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  filterMenu(category: string) {
    this.selectedCategory = category;
    if (category === 'Todos') {
      this.filteredDishes = this.dishes;
    } else {
      this.filteredDishes = this.dishes.filter(d => d.category === category);
    }
  }

  onSubmit() {
    if (this.reservationForm.valid) {
      console.log('Reserva enviada:', this.reservationForm.value);
      alert('¡Gracias! Tu reserva ha sido recibida. Nos pondremos en contacto pronto.');
      this.reservationForm.reset({ guests: 2 });
    }
  }
}
