import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[focusHide]'
})
export class FocusHideDirective {

  @HostListener("mousedown", ["$event"])
  public onMouseDownTrigger(event: any) {
      debugger;
    event.srcElement.parentNode.classList.add("monthTest")
  }

  @HostListener("focusout", ["$event"])
  public onFocusOutTrigger(event: any): void {
      debugger;
    event.srcElement.parentNode.classList.remove("monthTest")
  }

  constructor() { }

}