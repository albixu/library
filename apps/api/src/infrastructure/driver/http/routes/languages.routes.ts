/**
 * Languages Routes
 *
 * Fastify route definitions for language-related endpoints.
 * Routes are registered as a Fastify plugin for modularity.
 *
 * Used to populate the language filter dropdown in the frontend.
 */

import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import type { LanguagesController } from '../controllers/LanguagesController.js';

/**
 * Options for registering languages routes
 */
export interface LanguagesRoutesOptions extends FastifyPluginOptions {
  controller: LanguagesController;
}

/**
 * Registers languages routes on a Fastify instance
 *
 * Endpoints:
 * - GET /api/book-languages - List all distinct language codes sorted alphabetically
 *
 * @param fastify - Fastify instance
 * @param options - Route options including controller
 */
export async function languagesRoutes(
  fastify: FastifyInstance,
  options: LanguagesRoutesOptions,
): Promise<void> {
  const { controller } = options;

  /**
   * GET /api/book-languages
   * Retrieves all distinct language codes from books sorted alphabetically
   */
  fastify.get('/book-languages', async (request, reply) => {
    return controller.list(request, reply);
  });
}
