"use client"

import Image from "next/image";

export default function Home() {
  const handleClick = async () => {

    let data = {
      info1: { name: "Sameer", role: "Developer" },
      info2: { name: "Aditya", role: "Designer" },
      info3: { name: "Ishan", role: "Product Manager" },
      info4: { name: "Yash", role: "Developer" },
      info5: { name: "Krish", role: "Tester" },
      info6: { name: "Krunal", role: "UI/UX Designer" },
      info7: { name: "Amit", role: "DevOps Engineer" },
      info8: { name: "Aman", role: "Data Scientist" }
    };
    
    let a = await fetch("/api/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    let res = await a.json()
    console.log(res)
  }
  return (
    <div>
      <h1 className="text-2xl font-bold">Next.js API routes demo</h1>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}
