import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {

  form = {
    name: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guests: '',
    message: ''
  };

  constructor(private toast: ToastService) {}

  submitForm(): void {
    // Validation
    if (!this.form.name || !this.form.phone || !this.form.eventType) {
      this.toast.show('⚠️ Please fill in Name, Phone and Event Type!');
      return;
    }

    // WhatsApp message
    const msg = `🌸 *New Booking Request — Shinu Balloons*

👤 *Name:* ${this.form.name}
📞 *Phone:* ${this.form.phone}
🎉 *Event Type:* ${this.form.eventType}
📅 *Event Date:* ${this.form.eventDate || 'Not specified'}
👥 *Guest Count:* ${this.form.guests || 'Not specified'}
💬 *Special Requests:* ${this.form.message || 'None'}

_Sent via Shinu Balloons website_ 🌐`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/919518573596?text=${encoded}`, '_blank');

    // Toast + reset
    this.toast.show(`🎉 Thank you ${this.form.name}! We'll call you soon!`);
    this.form = {
      name: '',
      phone: '',
      eventType: '',
      eventDate: '',
      guests: '',
      message: ''
    };
  }
}