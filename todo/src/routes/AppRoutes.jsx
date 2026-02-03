import { Route, Routes } from 'react-router-dom'
import Login from '../pages/login/Login'
import Content from '../pages/dashboard/Content'
import Practice from '../pages/dashboard/Practice'
import NestedList from '../pages/dashboard/sidebar'
import Role from '../pages/dashboard/role'


const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/practice" element={<Practice />} />
      <Route path='/nestedlist' element={<NestedList/>}/>
      <Route path='/content' element={<Content/>}/>
      <Route path='/role' element={<Role/>}/>
    </Routes>
  )
}

export default AppRoutes
