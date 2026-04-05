import { useState, useCallback, useEffect } from 'react';
import { Memo, MemoRepository } from '../lib/repositories/MemoRepository';

export interface MemoUiState {
  memos: Memo[];
  activeMemo: Memo | null;
  isLoading: boolean;
  error: string | null;
}

export const useMemoViewModel = () => {
  const [state, setState] = useState<MemoUiState>({
    memos: [],
    activeMemo: null,
    isLoading: true,
    error: null,
  });

  const fetchMemos = useCallback(async () => {
    try {
      const memos = await MemoRepository.getAll();
      setState(prev => ({ ...prev, memos, isLoading: false }));
    } catch (e) {
      setState(prev => ({ ...prev, error: 'Failed to load memos', isLoading: false }));
    }
  }, []);

  useEffect(() => {
    fetchMemos();
  }, [fetchMemos]);

  const addMemo = async (content: string = '') => {
    try {
      const newMemo = await MemoRepository.add(content);
      setState(prev => ({
        ...prev,
        memos: [...prev.memos, newMemo],
        activeMemo: newMemo,
      }));
    } catch (e) {
      setState(prev => ({ ...prev, error: 'Failed to add memo' }));
    }
  };

  const updateActiveMemo = async (content: string) => {
    if (!state.activeMemo) return;
    try {
      await MemoRepository.update(state.activeMemo.id, content);
      setState(prev => ({
        ...prev,
        memos: prev.memos.map(m => m.id === state.activeMemo?.id ? { ...m, content, updatedAt: Date.now() } : m),
        activeMemo: { ...state.activeMemo!, content, updatedAt: Date.now() }
      }));
    } catch (e) {
      setState(prev => ({ ...prev, error: 'Failed to update memo' }));
    }
  };

  const selectMemo = (memo: Memo) => {
    setState(prev => ({ ...prev, activeMemo: memo }));
  };

  const deleteMemo = async (id: string) => {
    try {
      await MemoRepository.delete(id);
      setState(prev => ({
        ...prev,
        memos: prev.memos.filter(m => m.id !== id),
        activeMemo: prev.activeMemo?.id === id ? null : prev.activeMemo,
      }));
    } catch (e) {
      setState(prev => ({ ...prev, error: 'Failed to delete memo' }));
    }
  };

  return {
    ...state,
    addMemo,
    updateActiveMemo,
    selectMemo,
    deleteMemo,
  };
};
