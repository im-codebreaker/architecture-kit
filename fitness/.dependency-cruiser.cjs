/**
 * Expected layout: src/<module>/{index.ts,domain/,infrastructure/}
 * Paths are relative to the folder where you run the command.
 *
 * @type {import('dependency-cruiser').IConfiguration}
 */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      comment: 'You cannot change, test or move one file without the other.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'domain-not-to-infrastructure',
      comment:
        'Business rules must not change when we replace a technical detail. Import an interface from domain/ instead.',
      severity: 'error',
      from: { path: '^src/[^/]+/domain/' },
      to: { path: '^src/[^/]+/infrastructure/' },
    },
    {
      name: 'only-through-index',
      comment: "Import the module's index.ts. The other files are private to the module.",
      severity: 'error',
      from: { path: '^src/([^/]+)' },
      to: {
        path: '^src/[^/]+/',
        // $1 is the module of the importing file: inside a module, imports are free.
        pathNot: ['^src/$1/', '^src/[^/]+/index\\.ts$'],
      },
    },
    {
      name: 'not-to-unresolvable',
      comment:
        'The other rules cannot check an import that is not found. Check the package, or the path aliases in tsconfig.json.',
      severity: 'error',
      from: {},
      to: { couldNotResolve: true },
    },
    {
      name: 'no-orphans',
      comment: 'Nobody imports this file and it imports nothing. Use it or delete it.',
      severity: 'warn',
      from: {
        orphan: true,
        // Files read by a tool or by TypeScript, not by our code.
        pathNot: ['(^|/)\\.[^/]+\\.(js|cjs|mjs|ts)$', '\\.d\\.ts$'],
      },
      to: {},
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    // Also check `import type`, which disappears when TypeScript compiles.
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
  },
}
