import type { RequestHandler } from 'express';
import type { AnyZodObject, ZodEffects } from 'zod';

type Schema = AnyZodObject | ZodEffects<AnyZodObject>;
type ParsedRequest = {
  body?: unknown;
  query?: unknown;
  params?: unknown;
};

function hasParsedField(parsed: ParsedRequest, field: keyof ParsedRequest) {
  return Object.prototype.hasOwnProperty.call(parsed, field);
}

export function validate(schema: Schema): RequestHandler {
  return (req, _res, next) => {
    const parsed = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params
    }) as ParsedRequest;

    if (hasParsedField(parsed, 'body')) {
      req.body = parsed.body;
    }

    if (hasParsedField(parsed, 'params')) {
      req.params = parsed.params as typeof req.params;
    }

    if (hasParsedField(parsed, 'query')) {
      Object.defineProperty(req, 'query', {
        value: parsed.query,
        configurable: true,
        enumerable: true,
        writable: true
      });
    }

    next();
  };
}
