import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-us.component.html',
  styleUrls: ['./why-us.component.scss']
})
export class WhyUsComponent {
  reasons = [
    { icon: '⭐', title: 'Premium Quality', desc: 'Only the finest materials — fresh flowers, premium balloons, and elegant accessories for every event.' },
    { icon: '🎨', title: 'Creative Designs', desc: 'Unique, custom-crafted décor concepts that perfectly match your vision and theme.' },
    { icon: '⚡', title: 'On-Time Delivery', desc: 'We respect your special moments. Setup complete before your guests arrive — every time.' },
    { icon: '❤️', title: 'Made with Love', desc: 'Every arrangement is crafted with passion and care, because your memories deserve nothing less.' }
  ];
}
