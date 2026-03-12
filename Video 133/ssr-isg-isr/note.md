## SSR - Server Side Rendering
This is default bahaviour.

## SSG - Static Side Generation
Any content which does not have any network calls is a static page by default.

## ISG or ISR- Incremental Side Generation/Regenration
fetch in next.js caches the response 
To opt out use:
```
export const dynamic = 'force-dynamic';
```
However, there are exceptions, fetch request are not catch when:
- Used inside a Server Action.
- Used inside a Route Handler that uses the POST method. 