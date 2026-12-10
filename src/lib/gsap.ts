import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
// The mobile address bar resizes the viewport as it shows and hides; that must not move triggers.
ScrollTrigger.config({ ignoreMobileResize: true });
// Trigger positions depend on text height, which changes when Inter Tight replaces the fallback.
void document.fonts.ready.then(() => ScrollTrigger.refresh());

export { gsap, ScrollTrigger, SplitText, useGSAP };
