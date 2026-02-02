import { Route, Routes } from 'react-router-dom'
import Login from '../pages/login/Login'
import SideBar from '../pages/dashboard/SideBar'
import Inbox from '../pages/dashboard/Inbox'
import Starred from '../pages/dashboard/Starred'
import SendEmail from '../pages/dashboard/SendEmail'
import Drafts from '../pages/dashboard/Drafts'
import AllMail from '../pages/dashboard/AllMail'
import Trash from '../pages/dashboard/Trash'
import Spam from '../pages/dashboard/Spam'
import TodoListBox from '../pages/dashboard/content'
import Practice from '../pages/practice/practice'
import NestedList from '../pages/practice/NestedList'
import Content from '../pages/practice/content'

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/practice" element={<Practice />} />
      <Route path='/nestedlist' element={<NestedList/>}/>
      <Route path='/content' element={<Content/>}/>

      {/* SIDEBAR LAYOUT */}
      <Route path="/sidebar" element={<SideBar />}>
        <Route index element={<TodoListBox />} />   {/* default content */}
        <Route path="content" element={<TodoListBox />} />
        <Route path="inbox" element={<Inbox />} />
        <Route path="starred" element={<Starred />} />
        <Route path="send-email" element={<SendEmail />} />
        <Route path="drafts" element={<Drafts />} />
        <Route path="all-mail" element={<AllMail />} />
        <Route path="trash" element={<Trash />} />
        <Route path="spam" element={<Spam />} />
        
      </Route>

     

    </Routes>
  )
}

export default AppRoutes
