import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,createRoutesFromElements,Route,RouterProvider } from 'react-router'
import Home from './components/home/Home.jsx'
import About from './components/about/About.jsx'
import Contact from './components/contactUs/ContactUs.jsx'
import User from './components/User/User.jsx'
import Github, { LoaderData } from './components/Github/Github.jsx'

// const router = createBrowserRouter([{
//   path: '/',
//   element: <App/>,
//   children: [{
//     path: "",
//     element: <Home/>
//   },{
//     path: "about",
//     element: <About/>
//   }]
// }])

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
      <Route path='' element={<Home/>}/>
      <Route path='About' element={<About/>}/>
      <Route path='Contact' element={<Contact/>}/>
      <Route path='User/:UserId' element={<User/>}/>
      <Route 
      loader={LoaderData}
      path='Github' 
      element={<Github/>}/>
    </Route>
  )
)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
