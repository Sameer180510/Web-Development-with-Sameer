// 'redirect' matlb direct redirect kr dega dusre page pe
// aur 'rewrite' ka mtlb hai ki page to wahi rahega but uska data dusre given page se replace ho jayega 

// import { NextResponse } from 'next/server'

// // This function can be marked `async` if using `await` inside
// export function middleware(request) {
//     return NextResponse.json({message:"Hello, I am Sam  D2"})
//     return NextResponse.redirect(new URL('/home', request.url))
// }

// // See "Matching Paths" below to learn more
// export const config = {
//     matcher: '/about/:path*',
// }

import { NextResponse } from 'next/server'
 
export function middleware(request) {
  if (request.nextUrl.pathname.startsWith('/about')) {
    return NextResponse.rewrite(new URL('/', request.url))
  }
 
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // return NextResponse.rewrite(new URL('/', request.url))
    return NextResponse.redirect(new URL('/', request.url))
  }
}