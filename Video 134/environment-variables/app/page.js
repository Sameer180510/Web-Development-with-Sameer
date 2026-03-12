// "use client"

// .env.local file ko jada priority di jati hai compared to .env file
// .env.local file phle load hoti hai compared to .env file
// agr .env.local file present nhi hai tb .env ko hi priority di jati hai

import Image from "next/image";

export default function Home() {
  // console.log("The id is:",process.env.ID)
  // console.log("The secret is:",process.env.SECRET)
  return (
    <>
      {/* ye wala div kuch return nhi karega kyuki ye client component hai aur isiliye ye server componet ke environment variable ko access nhi kr sta */}
      <div>
        <div>.env</div>
        Hey, this is home. The id is {process.env.ID} and the secret is {process.env.SECRET} and the name is {process.env.NAME}
      </div>

      <br />

      {/* ye wala div ID aur SECRET return karega kyuki isme ID aur SECRET ko "NEXT_PUBLIC_" ke bad likha gya hai like NEXT_PUBLIC_ID aur NEXT_PUBLIC_SECRET isiliye ye server componet ke environment variable ko bhi access kr skta hai */}
      <div>
        <div>.env.local</div>
        Hey, this is home. The id is {process.env.NEXT_PUBLIC_ID}, the secret is {process.env.NEXT_PUBLIC_SECRET} which are loaded from .env.local and the name is {process.env.NAME} which is loaded from .env
      </div>
    </>
  );
}
