import { useState } from 'react';
import './App.css';
import { useForm } from 'react-hook-form';

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve()
      }, d * 1000)
    })
  }


  // Form submit handler
  const onSubmit = async (data) => {
    // await delay(2); // Simulating network delay 
    let r = await fetch("http://localhost:3000/", {
      method: "POST", headers: {
        "Content-Type": "application/json",
      }, body: JSON.stringify(data),
    })
    let res = await r.text()
    console.log(data, res)
    // if (data.username !== "Sameer") {
    //   setError("myform", { message: "Your form is not in good order because credentials are invalid" })
    // }
    // if (data.username === "Ishan"){
    //   setError("blocked", { message: "Sorry, this user is blocked" })
    // }
  };

  return (
    <>
      {/* <div className="container"> */}
      {/* <form action="" onSubmit={handleSubmit(onSubmit)} >
            <input type="text" name="username" />
            <input type="password" name="password" id="" />
            <input  type="submit" value="submit" />
            </form> */}

      {/* using react hook form  */}

      {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <input placeholder='Username dal apna' {...register("username", { required: true, minLength: { value: 3, message: "Min length of username is 3" }, maxLength: { value: 8, message: "Max length of username is 8" } })} type="text" />
          {/* {errors.username && <div className='red'>There is some error in massage</div>} */}
          {errors.username && <div className='red'>{errors.username.message}</div>}
          <br />
          <input placeholder='Ab password bhi dal le' {...register("password", { required: true, minLength: { value: 8, message: "Min length of pass is 8" } })} type="password" />
          {errors.password && <div className='red'>{errors.password.message}</div>}
          <br />
          <input disabled={isSubmitting} type="submit" value="submit" />
          {errors.myform && <div className='red'>{errors.myform.message}</div>}
          {errors.blocked && <div className='red'>{errors.blocked.message}</div>}
          <br />
        </form>
      </div>
    </>
  );
}

export default App;
