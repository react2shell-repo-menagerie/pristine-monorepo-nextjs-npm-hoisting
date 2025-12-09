# monorepo-nextjs-npm-hoisting - PRISTINE

This monorepo contains pristine versions of React/Next.js packages without any known vulnerabilities.


## Project Type
npm workspaces monorepo demonstrating hoisting issues where workspace package.json shows fixed version but root node_modules contains hoisted vulnerable version

## Variant: pristine

### Workspace Structure
- **Root**: npm workspaces configuration with hoisting enabled (default)
- **packages/app**: Next.js application
- **packages/shared**: Shared utility library

### Dependencies (packages/app)
```json
{
  "nextVersion": "^15.1.9",
  "reactVersion": "^18.3.1",
  "reactDomVersion": "^18.3.1"
}
```



## Testing

To check for vulnerabilities:
```bash
npm test
```

To apply fixes:
```bash
npm run fix
```

## Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.

## Workspace Commands

- `npm run dev --workspace=app` - Run dev server for app package
- `npm run build --workspace=app` - Build app package
- `npm install` - Must be run at root to update hoisted dependencies
