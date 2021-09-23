import { createAnimation, Animation, AnimationController } from "@ionic/angular";

export const enter_leavingAnimation = (baseEl: HTMLElement, opts?: any): Animation => {
  console.log('Opts: ', opts)
  debugger;
  if(opts.direction === 'forward') {
    const wrapperAnimation = createAnimation()
    .addElement(opts.enteringEl)
    .keyframes([
      { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
      { offset: 1, opacity: '1', transform: 'translateX(0px)' }
    ]);

    return createAnimation()
      .addElement(opts.enteringEl)
      .easing('ease-in')
      .duration(300)
      .addAnimation([wrapperAnimation]);
    // return enter;
  } else if (opts.direction === 'back') {
    
    const wrapperAnimation = createAnimation()
    .addElement(opts.leavingEl)
    .keyframes([
      { offset: 0, opacity: '1', transform: 'translateX(0px)' },
      { offset: 1, opacity: '0', transform: 'translateX(100%)' }
    ]);

    return createAnimation()
      .addElement(opts.leavingEl)
      .easing('ease-out')
      .duration(300)
      .addAnimation([wrapperAnimation]);
  }
};

export const enteringAnimation = (baseEl: HTMLElement, opts?: any): Animation => {
  if(opts.direction === 'forward') {
    const wrapperAnimation = createAnimation()
    .addElement(opts.enteringEl)
    .keyframes([
      { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
      { offset: 1, opacity: '1', transform: 'translateX(0px)' }
    ]);

    return createAnimation()
      .addElement(opts.enteringEl)
      .easing('ease-in')
      .duration(300)
      .addAnimation([wrapperAnimation]);
    // return enter;
  }
}

export const leavingAnimation = (baseEl: HTMLElement, opts?: any): Animation => {
    if (opts.direction === 'back') {
    const wrapperAnimation = createAnimation()
    .addElement(opts.leavingEl)
    .keyframes([
      { offset: 0, opacity: '1', transform: 'translateX(0px)' },
      { offset: 1, opacity: '0', transform: 'translateX(100%)' }
    ]);

    return createAnimation()
      .addElement(opts.leavingEl)
      .easing('ease-out')
      .duration(300)
      .addAnimation([wrapperAnimation]);
  }
}

export  function enterModalAnimation (baseEl: any) {
  const backdropAnimation = this.animationCtrl.create()
    .addElement(baseEl.querySelector('ion-backdrop')!)
    .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

  const wrapperAnimation = this.animationCtrl.create()
    .addElement(baseEl.querySelector('.modal-wrapper')!)
    .keyframes([
      { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
      { offset: 1, opacity: '1', transform: 'translateX(0px)' }
    ]);

  return this.animationCtrl.create()
    .addElement(baseEl)
    .easing('ease-out')
    .duration(300)
    .addAnimation([backdropAnimation, wrapperAnimation]);
}

export function leaveModalAnimation (baseEl: any) {
  const backdropAnimation = this.animationCtrl.create()
  .addElement(baseEl.querySelector('ion-backdrop')!)
  .fromTo('opacity', 'var(--backdrop-opacity)', '0.01');

const wrapperAnimation = this.animationCtrl.create()
  .addElement(baseEl.querySelector('.modal-wrapper')!)
  .keyframes([
    { offset: 0, opacity: '1', transform: 'translateX(0px)' },
    { offset: 1, opacity: '0.99', transform: 'translateX(100%)' }
  ]);

return this.animationCtrl.create()
  .addElement(baseEl)
  .easing('ease-in')
  .duration(300)
  .addAnimation([backdropAnimation, wrapperAnimation]);
  // return enterModalAnimation(baseEl).direction('reverse');
}


export  const enterAnimation2 = (baseEl: HTMLElement, opts?: any): Animation => {
    const DURATION = 1000;
    if(opts.direction === 'forward') {
      const wrapperAnimation = createAnimation()
      .addElement(opts.enteringEl)
      .keyframes([
        { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
        { offset: 1, opacity: '1', transform: 'translateX(0px)' }
      ]);

      return createAnimation()
        .addElement(opts.enteringEl)
        .easing('ease-out')
        .duration(500)
        .addAnimation([wrapperAnimation]);
    }else if (opts.direction === 'back') {
        // Fade in the previous page
        const rootAnimation = createAnimation()
        .addElement(opts.enteringEl)
        .duration(DURATION)
        .easing('ease-out')
        .fromTo('opacity', 0, 1);

        // Fade out the current top page
        const leavingAnim = createAnimation()
        .addElement(opts.leavingEl)
        .duration(DURATION)
        .easing('ease-out')
        .fromTo('opacity', 1, 0);

        // Chain both animations
        return createAnimation().addAnimation([rootAnimation, leavingAnim]);
    }
  }

  export function enter_leavingAnimationSamePage (baseEl: any): Animation  {

    console.log(baseEl.querySelector('app-store.ion-page'))
    console.log(baseEl.querySelector('app-listing.ion-page'))
    console.log(baseEl.querySelector('ion-tabs'))
    debugger;

    const wrapperAnimation = this.animationCtrl.create()
    .addElement(baseEl.querySelector('app-store.ion-page'))
    .keyframes([
      { offset: 0, opacity: '0.99', transform: 'translateX(100%)' },
      { offset: 1, opacity: '1', transform: 'translateX(0px)' }
    ]);

  return this.animationCtrl.create()
    .addElement(baseEl)
    .easing('ease-out')
    .duration(300)
    .addAnimation([wrapperAnimation]);
  }


// animation gia kwdika mesa se synartisi. to arrwo_down itan ena #id sto html kai to arrow_forwrad
      // if(arrow_down && this.perioxes[index].open) {
    //   debugger;
    //   let anA = this.animationCtrl.create()
    //   .addElement(arrow_down.el)
    //   .keyframes([
    //     { offset: 0, transform: 'rotate(0deg)' },
    //     { offset: 1, transform: 'rotate(-90deg)' }
    //   ])
    //   this.animationCtrl.create()
    //   .duration(500)
    //   .addAnimation([anA])
    //   .play();
    //   this.firstTime = false;
    // } else if(arrow_forward && !this.perioxes[index].open ){
    //   debugger;
    //   let anA = this.animationCtrl.create()
    //   .addElement(arrow_forward.el)
    //   .keyframes([
    //     { offset: 0, transform: 'rotate(-90deg)' },
    //     { offset: 1, transform: 'rotate(0deg)' }
    //   ])
    //   this.animationCtrl.create()
    //   .duration(500)
    //   .addAnimation([anA])
    //   .play();
    // } 


    //aniamation me tropo javascript
    // douleuei kai auto
    // let animation = (baseEl: HTMLElement, opts?: any): Animation => {
    //   debugger;
    //     const wrapperAnimation = createAnimation()
    //       .addElement(baseEl)
    //     .keyframes([
    //       { offset: 0, transform: 'rotate(0deg)' },
    //       { offset: 1, transform: 'rotate(-90deg)' }
    //     ]);
    
    //     return createAnimation()
    //        .addElement(baseEl)
    //       .easing('ease-in')
    //       .duration(300)
    //       .addAnimation([wrapperAnimation]);
    // }
    // animation(mytest.el).play()