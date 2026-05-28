import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ServicesComponent } from './components/services/services.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { WhyUsComponent } from './components/why-us/why-us.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    ServicesComponent,
    GalleryComponent,
    WhyUsComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  petals: { emoji: string; left: string; duration: string; size: string }[] = [];
  private petalEmojis = ['🌸', '🌺', '💮', '🌷'];
  private petalInterval: any;

  ngOnInit(): void {
    this.startPetals();
    this.initScrollReveal();
  }

  startPetals(): void {
    this.petalInterval = setInterval(() => {
      if (this.petals.length >= 12) return;
      this.petals.push({
        emoji: this.petalEmojis[Math.floor(Math.random() * this.petalEmojis.length)],
        left: Math.random() * 100 + 'vw',
        duration: (8 + Math.random() * 10) + 's',
        size: (0.8 + Math.random() * 0.8) + 'rem'
      });
      setTimeout(() => { if (this.petals.length) this.petals.shift(); }, 18000);
    }, 1800);
  }

  initScrollReveal(): void {
    setTimeout(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }, 100);
  }
}
