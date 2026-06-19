export interface IDictionaryService {
  isValidWord(word: string): boolean;
  getAnswerWords(): string[];
}
