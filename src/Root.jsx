import { Navigate, replace, Route, Routes } from "react-router-dom"
import React, { useEffect, useState } from "react"
import Register from "./page/Register"
import Test from './page/Test'
import Login from "./page/Login"
import Cookies from 'js-cookie'
import Admin from "./page/Admin"

const Root = () => {
  const [role, setRole] = useState()
  useEffect(() => {
    setRole(Cookies.get('role'))
  }, [])


  if (role == 'user') {
    return (
      <Routes>
        <Route path="/test" element={<Test />} />
        <Route path="*" element={<Navigate to={'/test'} replace />} />
      </Routes>
    )
  }
  else if (role == 'admin') {
    return (
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to={'/admin'} replace />} />

      </Routes>
    )
  }
  else {
    return (
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to={'/'} replace />} />

      </Routes>
    )
  }
}
export default Root




























// import { Navigate, Route, Routes } from "react-router-dom"
// import React, { useEffect, useState } from "react"
// import Test from "./page/Test"
// import Login from "./page/Login"
// import Register from "./page/Register"
// import Cookies from 'js-cookie'


// const Root = () => {
//   const [role, setRole] = useState()
//   useEffect(() => {
//     setRole(Cookies.get('role'))
//   }, [])

//   if (role === null) {
//     return <h1>Loading...</h1>
//   }

//   if (role == 'user') {
//     return (
//       <Routes>
//         <Route path="/test" element={<Test />} />
//         <Route path="*" element={<Navigate to={'/test'} replace/>} />
//       </Routes>
//     )
//   }

//   else if (role == 'admin') {
//     return (
//       <Routes>
//         <Route path="/admin" element={<h1>admin page</h1>} />
//       </Routes>
//     )
//   }

//   else {
//     return (
//       <Routes>
//         <Route path="/" element={<Register />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>
//     )
//   }
// }

// export default Root
