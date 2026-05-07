import React from 'react'
import { Route,Routes } from 'react-router-dom'
import SignUp from './Education/SignUp'
import Public from './Education/Public'
import SignUpTeacher from './Education/TeacherSignup'
import HomeStudents from './Education/HomeStudents'
import HomeTeacher from './Education/HomeTeacher'
import LoginStudent from './Education/LoginStudent'
import LoginTeacher from './Education/LoginTeacher'
import AssignmentCreate from './Education/AssignmentCreate'
import DoAssignment from './Education/DoAssignment'
import CelineFrontend from './CelineFrontend'
import ResultStudent from './Education/ResultStudent'
import Course from './Education/course'
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Public />} />
        <Route path="/studentsignup" element={<SignUp />} />
        <Route path='/teachersignup' element={<SignUpTeacher/>}/>
        <Route path='/loginstudent' element={<LoginStudent/>}/>
        <Route path='/loginteacher' element={<LoginTeacher/>}/>
        <Route path="/teacherhome" element={<HomeTeacher />} />
        <Route path="/studenthome" element={<HomeStudents />} />
        <Route path="/assignmentcreate" element={<AssignmentCreate />} />
        <Route path='/doassignment' element={<DoAssignment/>}/>
        <Route path='/result' element={<ResultStudent/>}/>
        <Route path='/course' element={<Course/>}/>
      </Routes>
      {/* <CelineFrontend/> */}
      {/* <ResultStudent/> */}
    </div>
  )
}
