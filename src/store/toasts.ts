import { create } from 'zustand'

export interface Toast {
  id: number
  text: string
  action?: { label: string; run: () => void }
}

interface Toasts {
  list: Toast[]
  push: (t: Omit<Toast, 'id'>) => void
  close: (id: number) => void
}

let next = 1

export const useToasts = create<Toasts>()((set) => ({
  list: [],
  push: (t) => set((s) => ({ list: [...s.list, { ...t, id: next++ }].slice(-3) })),
  close: (id) => set((s) => ({ list: s.list.filter((t) => t.id !== id) })),
}))

export const toast = (text: string, action?: Toast['action']) =>
  useToasts.getState().push({ text, action })
