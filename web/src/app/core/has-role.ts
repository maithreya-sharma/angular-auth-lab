import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { AuthService, Role } from './auth.service';

@Directive({ selector: '[hasRole]' })
export class HasRole {
  private auth = inject(AuthService);
  private tpl = inject(TemplateRef<unknown>);       // the element *hasRole is written on
  private vcr = inject(ViewContainerRef);           // the spot in the DOM where it can be rendered

  hasRole = input.required<Role | Role[]>();        // 'admin' or ['admin', 'user']
  private shown = false;

  constructor() {
    effect(() => {                                  // re-runs when currentUser or the input changes
      const allowed = [this.hasRole()].flat();      // turn a single role into an array
      const ok = allowed.includes(this.auth.currentUser()?.role as Role);
      if (ok && !this.shown) { this.vcr.createEmbeddedView(this.tpl); this.shown = true; }
      if (!ok && this.shown) { this.vcr.clear(); this.shown = false; }
    });
  }
}