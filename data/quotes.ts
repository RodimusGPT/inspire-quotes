export interface Quote {
  id: number;
  text: string;
  author: string;
}

export const quotes: Quote[] = [
  { id: 1, text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { id: 2, text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { id: 3, text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { id: 4, text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { id: 5, text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { id: 6, text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { id: 7, text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
  { id: 8, text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { id: 9, text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { id: 10, text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
  { id: 11, text: "Go confidently in the direction of your dreams. Live the life you have imagined.", author: "Henry David Thoreau" },
  { id: 12, text: "When you reach the end of your rope, tie a knot in it and hang on.", author: "Franklin D. Roosevelt" },
  { id: 13, text: "Always remember that you are absolutely unique. Just like everyone else.", author: "Margaret Mead" },
  { id: 14, text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { id: 15, text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { id: 16, text: "Get busy living or get busy dying.", author: "Stephen King" },
  { id: 17, text: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { id: 18, text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas Edison" },
  { id: 19, text: "If you want to live a happy life, tie it to a goal, not to people or things.", author: "Albert Einstein" },
  { id: 20, text: "Never let the fear of striking out keep you from playing the game.", author: "Babe Ruth" },
  { id: 21, text: "Money and success don't change people; they merely amplify what is already there.", author: "Will Smith" },
  { id: 22, text: "Your passion is waiting for your courage to catch up.", author: "Isabelle Lafleche" },
  { id: 23, text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { id: 24, text: "Teach thy tongue to say 'I do not know,' and thou shalt progress.", author: "Maimonides" },
  { id: 25, text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { id: 26, text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
  { id: 27, text: "When one door of happiness closes, another opens.", author: "Helen Keller" },
  { id: 28, text: "Everything has beauty, but not everyone sees it.", author: "Confucius" },
  { id: 29, text: "How wonderful it is that nobody need wait a single moment before starting to improve the world.", author: "Anne Frank" },
  { id: 30, text: "When I let go of what I am, I become what I might be.", author: "Lao Tzu" },
  { id: 31, text: "Life is really simple, but we insist on making it complicated.", author: "Confucius" },
  { id: 32, text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { id: 33, text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison" },
  { id: 34, text: "The best revenge is massive success.", author: "Frank Sinatra" },
  { id: 35, text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
  { id: 36, text: "The mind is everything. What you think you become.", author: "Buddha" },
  { id: 37, text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { id: 38, text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { id: 39, text: "Two roads diverged in a wood, and I took the one less traveled by.", author: "Robert Frost" },
  { id: 40, text: "I attribute my success to this: I never gave or took any excuse.", author: "Florence Nightingale" },
  { id: 41, text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { id: 42, text: "The most difficult thing is the decision to act, the rest is merely tenacity.", author: "Amelia Earhart" },
  { id: 43, text: "Every strike brings me closer to the next home run.", author: "Babe Ruth" },
  { id: 44, text: "Definiteness of purpose is the starting point of all achievement.", author: "W. Clement Stone" },
  { id: 45, text: "Life isn't about finding yourself. Life is about creating yourself.", author: "George Bernard Shaw" },
  { id: 46, text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { id: 47, text: "It's not whether you get knocked down, it's whether you get up.", author: "Vince Lombardi" },
  { id: 48, text: "We may encounter many defeats but we must not be defeated.", author: "Maya Angelou" },
  { id: 49, text: "Knowing is not enough; we must apply. Wishing is not enough; we must do.", author: "Johann Wolfgang von Goethe" },
  { id: 50, text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
];

export const getRandomQuote = (excludeId?: number): Quote => {
  let availableQuotes = quotes;
  if (excludeId !== undefined) {
    availableQuotes = quotes.filter(q => q.id !== excludeId);
  }
  const randomIndex = Math.floor(Math.random() * availableQuotes.length);
  return availableQuotes[randomIndex];
};
