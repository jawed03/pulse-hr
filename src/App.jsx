import { Route, Routes } from 'react-router-dom'
import SignUp from './components/Registration/SignUp'
import Completed from './components/Registration/Completed'
import OrganisationDetails from './components/Registration/OrganisationDetails'
import Registration from './components/Registration/Registration'
import VerifyEmail from './components/Registration/VerifyEmail'
import Home from './components/Home/Home'

const App = () => {
  return (
    <div className='w-full min-h-screen bg-black flex items-center justify-center'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registration" element={<Registration />} />
      </Routes>
    </div>
  )
}

export default App