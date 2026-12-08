/**
 * Use Cases barrel export
 */

export {
  CreateBookUseCase,
  type CreateBookInput,
  type CreateBookOutput,
  type CreateBookUseCaseDeps,
} from './CreateBookUseCase.js';

export {
  ListBookTypesUseCase,
  type BookTypeListItem,
} from './ListBookTypesUseCase.js';

export {
  ListCategoriesUseCase,
  type CategoryListItem,
} from './ListCategoriesUseCase.js';

export {
  ListBookLevelsUseCase,
  type BookLevelListItem,
} from './ListBookLevelsUseCase.js';

export {
  ListLanguagesUseCase,
  type LanguageListItem,
} from './ListLanguagesUseCase.js';

export {
  SearchBooksUseCase,
  type SearchBooksInput,
  type SearchBooksOutput,
  type SearchBooksItemOutput,
  type SearchBooksPagination,
  type SearchBooksUseCaseDeps,
} from './SearchBooksUseCase.js';

export {
  GetRecommendationsUseCase,
  type GetRecommendationsUseCaseDeps,
} from './GetRecommendationsUseCase.js';
