import React from 'react'
import GoogleButton from 'react-google-button'
import {auth} from './config'
import { GoogleAuthProvider,signInWithPopup } from 'firebase/auth'

const style = {
    wrapper: `flex justify-center`
}

const googleSignIn = () =>{
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth,provider);
}

const Signin = () => {
  return (
    <div className={style.wrapper}>
        <GoogleButton onClick={googleSignIn}/>
    </div>
  )
}

export default Signin