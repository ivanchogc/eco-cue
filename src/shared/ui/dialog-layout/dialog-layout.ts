import { A11yModule } from '@angular/cdk/a11y';
import { Component, input, output } from '@angular/core';
import { LucideX } from '@lucide/angular';

@Component({
  selector: 'app-dialog',
  templateUrl: 'dialog-layout.html',
  styleUrl: 'dialog-layout.css',
  imports: [A11yModule, LucideX],
})
export class Dialog {
  readonly title = input.required<string>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly closed = output<void>();

  private pressedOnOverlay = false;

  protected onPointerDown(event: PointerEvent): void {
    this.pressedOnOverlay = event.target === event.currentTarget;
  }

  protected onOverlayClick(event: MouseEvent): void {
    if (this.pressedOnOverlay && event.target === event.currentTarget) this.close();
  }

  close(): void {
    this.closed.emit();
  }
}
