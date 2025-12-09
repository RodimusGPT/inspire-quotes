import { create } from 'zustand';
import { Quote, getRandomQuote } from '../data/quotes';

interface QuoteStore {
  currentQuote: Quote;
  getNewQuote: () => void;
}

export const useQuoteStore = create<QuoteStore>((set, get) => ({
  currentQuote: getRandomQuote(),
  getNewQuote: () => {
    const currentId = get().currentQuote.id;
    const newQuote = getRandomQuote(currentId);
    set({ currentQuote: newQuote });
  },
}));
