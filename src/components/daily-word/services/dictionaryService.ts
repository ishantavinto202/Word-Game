import guessDictionary from '../data/guessDictionary.json';
import answerList from '../data/answerList.json';
import type { IDictionaryService } from './interfaces/IDictionaryService';

const GUESS_SET = new Set((guessDictionary as string[]).map((w) => w.toLowerCase()));
const ANSWERS = (answerList as string[]).map((w) => w.toLowerCase());

class DictionaryService implements IDictionaryService {
  isValidWord(word: string): boolean {
    return GUESS_SET.has(word.toLowerCase());
  }

  getAnswerWords(): string[] {
    return ANSWERS;
  }
}

export const dictionaryService = new DictionaryService();
