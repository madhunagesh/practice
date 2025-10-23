import { Injectable, TemplateRef } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToosterService {
  showSuccess(arg0: string) {
    throw new Error('Method not implemented.');
  }
  showError(arg0: string) {
    throw new Error('Method not implemented.');
  }


  toasts: Toast[] = [];
  constructor() { }

	show(toast: Toast) {
		this.toasts.push(toast);
	}

}
export interface Toast {
	classname?: string;
	delay?: number;
}

