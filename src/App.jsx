import { Route, Routes } from 'react-router-dom'
import SignUp from './components/SignUp'
import Completed from './components/Completed'
import OrganisationDetails from './components/OrganisationDetails'
import VerifyEmail from './components/VerifyEmail'
import Registration from './pages/Registration'
import Home from './pages/Home'
import Login from './pages/Login'

const App = () => {
  return (
    <div className='w-full min-h-screen bg-white flex items-center justify-center'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default App