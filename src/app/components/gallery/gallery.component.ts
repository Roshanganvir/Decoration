import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent implements AfterViewInit {

  items = [
    {
      type: 'video',
      videoUrl: 'assets/video/8811087-hd_1920_1080_25fps.mp4',
      label: 'Birthday Magic'
    },
    {
      type: 'video',
      videoUrl: 'assets/video/9215330-hd_1080_1920_30fps.mp4',
      label: 'Floral Dreams'
    },
    {
      type: 'video',
      videoUrl: 'assets/video/7100830-uhd_3840_2160_30fps.mp4',
      label: 'Wedding Bliss'
    },
    {
      type: 'video',
      videoUrl: 'assets/video/12628072_1920_1080_30fps.mp4',
      label: 'Baby Shower Joy'
    },
    {
      type: 'video',
      videoUrl: 'assets/video/istockphoto-2262658365-640_adpp_is.mp4',
      label: 'Corporate Events'
    },
  ];

  activeVideo: string | null = null;

  openModal(url: string) {
    this.activeVideo = url;
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.activeVideo = null;
    document.body.style.overflow = '';
  }

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.12 }
    );
    this.el.nativeElement
      .querySelectorAll('.reveal, .gallery-item')
      .forEach((el: Element) => observer.observe(el));
  }
}