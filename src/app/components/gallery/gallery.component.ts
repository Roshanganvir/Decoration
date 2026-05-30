import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface GalleryItem {
  src: string;
  label: string;
  category: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent implements AfterViewInit {

  categories = [
    { id: 'all',              label: '✨ All',              },
    { id: 'birthday',         label: '🎂 Birthday',         },
    { id: 'baby-shower',      label: '👶 Baby Shower',      },
    { id: 'flowers',          label: '💐 Flowers',          },
    { id: 'special',          label: '💕 Special',          },
  ];

  activeCategory = 'all';
  lightboxImg: string | null = null;

  allItems: GalleryItem[] = [
    // ── Birthday ──────────────────────────────────
    { src: 'assets/gallery/birthday/b1.jpg',  label: 'Birthday Setup',    category: 'birthday' },
    { src: 'assets/gallery/birthday/b2.jpg',  label: 'Happy Birthday',    category: 'birthday' },
    { src: 'assets/gallery/birthday/b3.jpg',  label: 'Birthday Arch',     category: 'birthday' },
    { src: 'assets/gallery/birthday/b4.jpg',  label: 'Birthday Stage',    category: 'birthday' },
    { src: 'assets/gallery/birthday/b5.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
        { src: 'assets/gallery/birthday/b6.jpg',  label: 'Birthday Balloon',  category: 'birthday' },

            { src: 'assets/gallery/birthday/b5.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b7.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b8.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b9.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b10.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b11.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b12.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b13.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b14.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b15.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b16.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b17.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b18.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b19.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b20.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b21.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b22.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b23.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b24.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b25.jpg',  label: 'Birthday Balloon',  category: 'birthday' },
    { src: 'assets/gallery/birthday/b26.jpg',  label: 'Birthday Balloon',  category: 'birthday' },


    // ── Baby Shower ───────────────────────────────
    { src: 'assets/gallery/baby-shower/bs1.jpg', label: 'Baby Shower',     category: 'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs2.jpg', label: 'Baby Shower Arch',category: 'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs3.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs4.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs5.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs6.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs7.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs8.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs9.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs10.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs11.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs12.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs13.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs14.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs15.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs16.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs17.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs18.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs19.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs20.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs21.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs22.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs23.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs24.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs25.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs26.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs27.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs28.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs29.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs30.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs31.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs32.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs33.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs34.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs35.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs36.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs37.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs38.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs39.jpg', label: 'Baby Shower Decor',category:'baby-shower' },
    { src: 'assets/gallery/baby-shower/bs40.jpg', label: 'Baby Shower Decor',category:'baby-shower' },


    // ── Flowers ───────────────────────────────────
    { src: 'assets/gallery/flowers/f1.jpg', label: 'Petal Rangoli',    category: 'flowers' },
    { src: 'assets/gallery/flowers/f2.jpg', label: 'Flower Wall',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f3.jpg', label: 'Flower Decoration',category: 'flowers' },
    { src: 'assets/gallery/flowers/f4.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f5.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f6.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f7.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f8.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f9.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f10.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f11.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f12.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f13.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f14.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f15.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f16.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f17.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f18.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f19.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f20.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f21.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f22.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f23.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f24.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f25.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f25.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f26.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f27.jpg', label: 'Floral Path',      category: 'flowers' },
    { src: 'assets/gallery/flowers/f28.jpg', label: 'Floral Path',      category: 'flowers' },


    // ── Special ───────────────────────────────────
    { src: 'assets/gallery/special/s1.jpg', label: 'Room Decoration', category: 'special' },
    { src: 'assets/gallery/special/s2.jpg', label: 'Anniversary',     category: 'special' },
    { src: 'assets/gallery/special/s3.jpg', label: 'Anniversary',     category: 'special' },
    { src: 'assets/gallery/special/s4.jpg', label: 'Anniversary',     category: 'special' },
    { src: 'assets/gallery/special/s5.jpg', label: 'Anniversary',     category: 'special' },
    { src: 'assets/gallery/special/s6.jpg', label: 'Anniversary',     category: 'special' },
    { src: 'assets/gallery/special/s7.jpg', label: 'Anniversary',     category: 'special' },
    { src: 'assets/gallery/special/s8.jpg', label: 'Anniversary',     category: 'special' },

  ];

  get filteredItems(): GalleryItem[] {
    if (this.activeCategory === 'all') return this.allItems;
    return this.allItems.filter(i => i.category === this.activeCategory);
  }

  setCategory(id: string): void {
    this.activeCategory = id;
  }

  openLightbox(src: string): void {
    this.lightboxImg = src;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxImg = null;
    document.body.style.overflow = '';
  }

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.08 }
    );
    this.el.nativeElement
      .querySelectorAll('.reveal')
      .forEach((el: Element) => observer.observe(el));
  }
}