import { Route, Routes } from 'react-router-dom'
import Login from '../pages/login/Login'
import Users from '../pages/contents/Users'
import Team from '../pages/contents/Team'
import SDLC from '../pages/contents/SDLC'
import Home from '../pages/contents/Home'
import RolesTable from '../pages/dialog/editdialog/EditRole'

import Role from '../pages/contents/role'
import Navbar from '../component/navbar'
import NestedList from '../component/sidebar'
import Charging from '../pages/contents/Charging'
import UserPage from '../userpage/userPage'
import MainContent from '../component/MainContent'
import DataTable from '../component/reuseable/DataTable'
import Confirmation from '../component/reuseable/Confirmation'
import Snackbar from '../component/reuseable/snackbar'
import TopNavContent from '../component/TopNavContent'
import EditTeam from '../pages/dialog/editdialog/EditTeam'



const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="*" element={<Navbar />} />
      <Route path='/userpage' element={<UserPage/>}/>
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path='/nestedlist' element={<NestedList/>}/>
      <Route path='/Navbar' element={<Navbar/>}/>
      <Route path='/users' element={<Users/>}/>
      <Route path='/team' element={<Team/>}/>
      <Route path='/sdlc' element={<SDLC/>}/>
      <Route path='/editrole' element={<RolesTable/>}/>
      <Route path='/role' element={<Role/>}/>
      <Route path='/topnavcontent' element={<TopNavContent/>}/>
      <Route path='/charging' element={<Charging/>}/>
      <Route path='/maincontent' element={<MainContent/>}/>
      <Route path='/datatable' element={<DataTable/>}/>
      <Route path='/confirmation' element={<Confirmation/>}/>
       <Route path='/snackbar' element={<Snackbar/>}/>
       <Route path='/editteam' element={<EditTeam/>}/>

    </Routes>
  )
}

export default AppRoutes
