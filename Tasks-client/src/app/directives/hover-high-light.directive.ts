import { Directive,Input,ElementRef,HostListener } from '@angular/core';

@Directive({
  selector: '[appHoverHighLight]'
})
export class HoverHighLightDirective{

  @Input('color') highLightColor: string = 'rgb(172, 173, 175)';

  private defaultColor: string = '';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.defaultColor = this.el.nativeElement.style.backgroundColor;
    this.el.nativeElement.style.backgroundColor = this.highLightColor;
    this.el.nativeElement.style.transition = 'background-color 0.3s ease';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = this.defaultColor;
  }


}
