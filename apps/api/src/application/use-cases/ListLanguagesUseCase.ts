/**
 * ListLanguagesUseCase
 *
 * Application service that retrieves distinct language codes from books.
 * Languages are returned sorted alphabetically (A-Z).
 *
 * Used to populate the language filter dropdown in the frontend.
 *
 * Flow:
 * 1. Query distinct non-null language codes from books table
 * 2. Map to DTOs with only the language code
 * 3. Return the list
 */

import type { BookRepository } from '../ports/BookRepository.js';

/**
 * Output DTO for language list items
 * Only includes the language code (ISO 639-1)
 */
export interface LanguageListItem {
  code: string;
}

/**
 * Use case for listing distinct languages
 */
export class ListLanguagesUseCase {
  constructor(private readonly bookRepository: BookRepository) {}

  /**
   * Retrieves distinct language codes from books
   *
   * @returns Promise resolving to array of LanguageListItem DTOs
   */
  async execute(): Promise<LanguageListItem[]> {
    const languages = await this.bookRepository.findDistinctLanguages();
    return this.mapToDto(languages);
  }

  /**
   * Maps language codes to LanguageListItem DTOs
   */
  private mapToDto(languages: string[]): LanguageListItem[] {
    return languages.map((code) => ({
      code,
    }));
  }
}
