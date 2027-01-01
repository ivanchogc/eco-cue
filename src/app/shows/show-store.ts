import { computed, inject, Service, signal } from '@angular/core';
import { ShowRepository } from './show-repository';
import { Show, ShowIcon } from './show.model';

@Service()
export class ShowStore {
  private repository = inject(ShowRepository);

  private _shows = signal<Show[]>([]);
  private _isLoading = signal(false);
  private _error = signal<string | null>(null);

  readonly shows = this._shows.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly total = computed(() => this._shows().length);

  async load(): Promise<void> {
    this._isLoading.set(true);
    this._error.set(null);
    try {
      this._shows.set(await this.repository.getAll());
    } catch {
      this._error.set('No se pudieron cargar los shows.');
    } finally {
      this._isLoading.set(false);
    }
  }

  async create(name: string, icon: ShowIcon): Promise<void> {
    const show = await this.repository.create(name, icon);
    this._shows.update((shows) => [...shows, show]);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
    this._shows.update((shows) => shows.filter((show) => show.id !== id));
  }
}
