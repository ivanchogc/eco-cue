import { A11yModule } from '@angular/cdk/a11y';
import { Component, inject, output, signal } from '@angular/core';
import { form, FormField, FormRoot, required, validate } from '@angular/forms/signals';
import { LucideDynamicIcon } from '@lucide/angular';
import { Dialog } from '../../../shared/ui/dialog-layout/dialog-layout';
import { SHOW_ICON_NAMES, ShowIcon } from '../show.model';
import { ShowStore } from '../show-store';

@Component({
  selector: 'app-new-show-dialog',
  templateUrl: './new-show-dialog.html',
  styleUrl: './new-show-dialog.css',
  imports: [A11yModule, Dialog, FormField, FormRoot, LucideDynamicIcon],
})
export class NewShowDialog {
  private readonly store = inject(ShowStore);

  readonly closed = output<void>();
  protected readonly icons = SHOW_ICON_NAMES;

  private readonly model = signal<{ name: string; icon: ShowIcon }>({ name: '', icon: 'drama' });

  protected readonly showForm = form(
    this.model,
    (path) => {
      required(path.name, { message: 'Escribe el nombre del show.' });
      validate(path.name, ({ value }) =>
        value() && !value().trim()
          ? { kind: 'blank', message: 'El nombre no puede ser solo espacios.' }
          : undefined,
      );
    },
    {
      submission: {
        action: async () => {
          const { name, icon } = this.model();
          try {
            await this.store.create(name.trim(), icon);
            this.closed.emit();
            return undefined;
          } catch {
            return { kind: 'save', message: 'No se pudo crear el show.' };
          }
        },
      },
    },
  );
}
