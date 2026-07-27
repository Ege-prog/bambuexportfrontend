import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Wraps an async Express handler so a rejected promise is forwarded to
 * next(err) instead of becoming an unhandled rejection. Express 4 does not
 * catch errors thrown inside async handlers on its own — without this, a
 * single failed Prisma call (e.g. a unique-constraint race) crashes the
 * whole process instead of returning a 500 for just that request.
 */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}
