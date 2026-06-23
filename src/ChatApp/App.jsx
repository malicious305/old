import React from 'react'
import Navbar from './ChatApp/Navbar'
import {auth} from './ChatApp/config'
import { useAuthState } from 'react-firebase-hooks/auth';
import Chat from './ChatApp/Chat'

const style = {
  appContainer:`max-w-[728px] mx-auto text-center`,
  sectionContainer:`flex flex-col h-[90vh] bg-gray-100 mt-10 shadow-xl relative`
}


const App = () => {
  const [user] = useAuthState(auth);
  //console.log(user);
  return (
    <div className={style.appContainer}>
          <section className={style.sectionContainer}>
              {/* navbar */}
              <Navbar />
              {/* chat component */}
              {user ? <Chat /> : null}
          </section>
    </div>
  )
}

export default App