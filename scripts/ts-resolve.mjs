// Minimal ESM resolve hook: retries extensionless relative specifiers with ".ts".
export async function resolve(specifier, context, next) {
  try { return await next(specifier, context) } catch (e) {
    if (/^\.\.?\//.test(specifier) && !/\.\w+$/.test(specifier)) return next(specifier + '.ts', context)
    throw e
  }
}
