import { Route, Routes } from 'react-router-dom'
import Login from '../pages/login/Login'
import Content from '../pages/dashboard/Content'
import NestedList from '../pages/dashboard/sidebar'
import Role from '../pages/dashboard/role'
import Users from '../pages/dashboard/Users'
import Team from '../pages/dashboard/Team'
import SDLC from '../pages/dashboard/SDLC'
import Home from '../pages/dashboard/Home'
import AlertDialogSlide from '../pages/dialog/EditRole'



const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path='/nestedlist' element={<NestedList/>}/>
      <Route path='/content' element={<Content/>}/>
      <Route path='/users' element={<Users/>}/>
      <Route path='/team' element={<Team/>}/>
      <Route path='/sdlc' element={<SDLC/>}/>
      <Route path='/editrole' element={<AlertDialogSlide/>}/>
      <Route path='/role' element={<Role/>}/>
      

    </Routes>
  )
}

export default AppRoutes
