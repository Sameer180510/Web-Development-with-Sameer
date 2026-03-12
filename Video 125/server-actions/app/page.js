"use client"

import { submitAction } from "@/actions/form";
import { useRef } from "react" // Form ko reset karane ke liye use kr rhe hai but 
// Next.js ke new version me form automatically reset ho jata hai 

export default function Home() {
  let ref = useRef() // for reset purpose
  return (
    <div className="w-2/3 mx-auto my-12">
      {/* <form action={submitAction}> */}
      <form ref={ref} action={(e) => { submitAction(e); ref.current.reset() }}> {/*for reseting form*/}
        <div>
          <label htmlFor="name">Name</label>
          <input className="text-white mx-5" type="text" name="name" id="name" />
        </div>
        <div>
          <label htmlFor="add">Address</label>
          <input className="text-white mx-5" type="text" name="add" id="add" />
        </div>
        <div>
          <button className="border border-blue-600 px-5">Submit</button>
        </div>
      </form>
    </div>
  );
}
