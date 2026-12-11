'use client';
import { gsap } from 'gsap';
import { initHeroMotion } from './heroMotion';
import { initCollaborationMotion } from './collaborationMotion';
import { initMobileProjectMotion } from './mobileProjectMotion';
import { initWorkServicesMotion } from './workServicesMotion';
import { initManifestoProcessMotion } from './manifestoProcessMotion';
import { initAboutMotion } from './aboutMotion';
import { initFounderShowcase } from './founderShowcase';
import { initContactMotion } from './contactMotion';
import { initSelectedWorkMotion } from './selectedWorkMotion';
import { initNavScrollSpy } from './navScrollSpy';
import { initMotionCatchUp } from './motionCatchUp';
import { initHabeshaCollageSwap } from './habeshaCollageSwap';
import { initContactDetails } from './contactDetails';

let initialized = false;
export function initClientMotion() {
  if (initialized) return;
  initialized = true;
  window.gsap = gsap;
  initHabeshaCollageSwap();
  initContactDetails();
  initMotionCatchUp();
  initHeroMotion();
  initCollaborationMotion();
  initMobileProjectMotion();
  initWorkServicesMotion();
  initManifestoProcessMotion();
  initAboutMotion();
  initFounderShowcase();
  initContactMotion();
  initSelectedWorkMotion();
  initNavScrollSpy();
}
