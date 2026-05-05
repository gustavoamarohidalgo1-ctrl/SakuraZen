import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dishes = [
    {
      name: 'Tonkotsu Ramen',
      description: 'Caldo de 24 horas, chashu marinado y fideos artesanales.',
      price: 18.00,
      image: 'https://images.unsplash.com/photo-1552611052-d59a0d9741bc?w=1000',
      category: 'Ramen'
    },
    {
      name: 'Omakase Selection',
      description: 'La elección del chef. Los cortes más frescos del día.',
      price: 45.00,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=1000',
      category: 'Sushi'
    },
    {
      name: 'Ebi Tempura',
      description: 'Langostinos tigres en tempura ligera y crujiente.',
      price: 22.00,
      image: 'https://images.unsplash.com/photo-1558985250-27a406d64cb3?w=1000',
      category: 'Entradas'
    }
  ];

  private galleryImages = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    'https://images.unsplash.com/photo-1552611052-d59a0d9741bc?w=800',
    'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=800',
    'https://images.unsplash.com/photo-1516211697149-c8541c9aefc3?w=800',
    'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800',
    'https://images.unsplash.com/photo-1493857671297-66f198244ca0?w=800'
  ];

  private testimonials = [
    {
      text: "La mejor experiencia de sushi en la ciudad. El Omakase fue simplemente sublime.",
      author: "Elena Rodríguez",
      role: "Crítica Gastronómica"
    },
    {
      text: "Un ambiente que te transporta a Kyoto. El Tonkotsu Ramen tiene un sabor auténtico y profundo.",
      author: "Marco Saito",
      role: "Chef Aficionado"
    }
  ];

  private chefs = [
    {
      name: 'Kenji Yamamoto',
      role: 'Executive Sushi Chef',
      bio: '20 años de experiencia en los mercados de pescado de Tokio.',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600'
    },
    {
      name: 'Yumi Tanaka',
      role: 'Master of Ramen',
      bio: 'Especialista en caldos tradicionales y técnicas de fermentación.',
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600'
    }
  ];

  getDishes() { return this.dishes; }
  getGallery() { return this.galleryImages; }
  getTestimonials() { return this.testimonials; }
  getChefs() { return this.chefs; }
}
