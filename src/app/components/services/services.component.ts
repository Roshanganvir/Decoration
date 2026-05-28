import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services = [
    { icon: '🎈', name: 'Balloon Decoration', desc: 'Stunning balloon arrangements, arches, columns, and bespoke installations that transform any space into a magical celebration.', tags: ['Arches', 'Columns', 'Bouquets', 'Garlands'] },
    { icon: '🌸', name: 'Flower Arrangements', desc: 'Fresh, fragrant florals crafted into centerpieces, mandaps, stage décor, and entrance arrangements that leave everyone breathless.', tags: ['Centerpieces', 'Mandaps', 'Bouquets', 'Stage'] },
    { icon: '📋', name: 'Event Planning', desc: 'End-to-end event coordination — concept, design, execution and delivery for every special occasion in your life.', tags: ['Concept', 'Design', 'Execution', 'Delivery'] },
    { icon: '🎂', name: 'Birthdays', desc: 'Make every birthday unforgettable with themed décor, balloon art, and floral magic tailored to the birthday star.', tags: ['Themes', 'Balloon Art', 'Cake Tables'] },
    { icon: '💍', name: 'Weddings & Anniversaries', desc: 'Romance in every petal and balloon — from intimate anniversaries to grand wedding celebrations filled with love.', tags: ['Mandap', 'Stage', 'Reception', 'Pheras'] },
    { icon: '🏢', name: 'Corporate & More', desc: 'Professional décor for baby showers, corporate events, product launches, and every occasion worth celebrating.', tags: ['Baby Showers', 'Corporate', 'Launches', 'Parties'] }
  ];
}
