// Repository Layer: Data Persistence Abstraction
export interface Memo {
  id: string;
  content: string;
  updatedAt: number;
}

export class MemoRepository {
  private static STORAGE_KEY = 'orbit_memos';

  static async getAll(): Promise<Memo[]> {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  static async save(memos: Memo[]): Promise<void> {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(memos));
  }

  static async add(content: string): Promise<Memo> {
    const memos = await this.getAll();
    const newMemo: Memo = {
      id: crypto.randomUUID(),
      content: content,
      updatedAt: Date.now()
    };
    memos.push(newMemo);
    await this.save(memos);
    return newMemo;
  }

  static async update(id: string, content: string): Promise<void> {
    const memos = await this.getAll();
    const index = memos.findIndex(m => m.id === id);
    if (index !== -1) {
      memos[index].content = content;
      memos[index].updatedAt = Date.now();
      await this.save(memos);
    }
  }

  static async delete(id: string): Promise<void> {
    const memos = await this.getAll();
    const filtered = memos.filter(m => m.id !== id);
    await this.save(filtered);
  }
}
