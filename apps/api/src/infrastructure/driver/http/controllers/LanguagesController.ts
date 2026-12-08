/**
 * Languages Controller
 *
 * HTTP request handlers for language-related endpoints.
 * Follows the thin controller pattern - delegates business logic to use cases.
 *
 * Used to populate the language filter dropdown in the frontend.
 */

import type { FastifyReply, FastifyRequest } from 'fastify';
import type { ListLanguagesUseCase } from '../../../../application/use-cases/ListLanguagesUseCase.js';
import type { Logger } from '../../../../application/ports/Logger.js';
import { noopLogger } from '../../../../application/ports/Logger.js';
import { successResponse } from '../schemas/common.schemas.js';
import { mapErrorToHttpResponse } from '../errors/HttpErrorMapper.js';

/**
 * Dependencies required by LanguagesController
 */
export interface LanguagesControllerDeps {
  listLanguagesUseCase: ListLanguagesUseCase;
  logger?: Logger;
}

/**
 * LanguagesController
 *
 * Handles HTTP requests for language operations.
 * Responsibilities:
 * - Call appropriate use case
 * - Map responses to standardized API format
 * - Handle errors with appropriate status codes
 */
export class LanguagesController {
  private readonly listLanguagesUseCase: ListLanguagesUseCase;
  private readonly logger: Logger;

  constructor(deps: LanguagesControllerDeps) {
    this.listLanguagesUseCase = deps.listLanguagesUseCase;
    this.logger = deps.logger?.child({ name: 'LanguagesController' }) ?? noopLogger;
  }

  /**
   * GET /api/book-languages
   *
   * Retrieves all distinct language codes from books.
   * Languages are sorted alphabetically (A-Z).
   *
   * Response format: { success: true, data: LanguageListItem[], error: null }
   *
   * @returns 200 OK with array of language codes
   * @returns 500 Internal Server Error for unexpected errors
   */
  async list(
    request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<FastifyReply> {
    this.logger.debug('Received list languages request');

    try {
      const languages = await this.listLanguagesUseCase.execute();

      this.logger.debug('Languages retrieved', {
        count: languages.length,
      });

      return reply.status(200).send(successResponse(languages));
    } catch (error) {
      const errorResponse = mapErrorToHttpResponse(error);

      if (errorResponse.statusCode >= 500) {
        this.logger.error('Unexpected error listing languages', {
          error: error instanceof Error ? error.message : String(error),
          stack: error instanceof Error ? error.stack : undefined,
        });
      } else {
        this.logger.debug('Languages request rejected', {
          statusCode: errorResponse.statusCode,
          error: errorResponse.body.error?.message,
        });
      }

      return reply.status(errorResponse.statusCode).send(errorResponse.body);
    }
  }
}
