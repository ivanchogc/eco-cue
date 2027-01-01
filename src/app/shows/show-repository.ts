import { Service } from '@angular/core';
import { getDb } from '../database/eco-cue-db';
import { Show, ShowIcon } from './show.model';

@Service()
export class ShowRepository {
  async getAll(): Promise<Show[]> {
    const db = await getDb();
    const shows = await db.getAll('shows');
    return shows.sort((a, b) => a.createdAt - b.createdAt);
  }

  async create(name: string, icon: ShowIcon): Promise<Show> {
    const db = await getDb();
    const now = Date.now();
    const show: Show = {
      id: crypto.randomUUID(),
      name,
      createdAt: now,
      updatedAt: now,
      icon: icon,
      cueCount: 0,
    };
    await db.add('shows', show);
    void navigator.storage?.persist?.();
    return show;
  }

  async delete(id: string): Promise<void> {
    const db = await getDb();
    await db.delete('shows', id);
  }
}
