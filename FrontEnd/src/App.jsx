import React from 'react'
import { Route, Routes } from 'react-router'
import HomeScreen from './screens/HomeScreen/HomeScreen'
import LoginScreen from './screens/LoginScreen/LoginScreen'
import RegisterScreen from './screens/RegisterScreen/RegisterScreen'
import VerifyEmailScreen from './screens/VerifyEmailScreen/VerifyEmailScreen'
import ResendEmailVerificationScreen from './screens/ResendEmailVerificationScreen/ResendEmailVerificationScreen'
import ForgotPasswordScreen from './screens/ForgotPasswordScreen/ForgotPasswordScreen'
import ResetPasswordScreen from './screens/ResetPasswordScreen/ResetPasswordScreen'
import CreateWorkspaceScreen from './screens/CreateWorkspaceScreen/CreateWorkspaceScreen'
import WorkspaceScreen from './screens/WorkspaceScreen/WorkspaceScreen'
import JoinWorkspaceScreen from './screens/JoinWorkspaceScreen/JoinWorkspaceScreen'
import WelcomeScreen from './screens/WelcomeScreen/WelcomeScreen'
import AuthMiddleware from './middleware/AuthMiddleware'


const App = () => {
  return (
    <Routes>
      <Route element={<AuthMiddleware/>}>
      
      <Route path='/' element={<HomeScreen/>}/>
      <Route path='/home' element={<HomeScreen/>}/>
      <Route path='/workspaces/new' element={<CreateWorkspaceScreen/>}/>
      <Route path='/workspace/:workspace_id' element={<WorkspaceScreen/>}/>
      </Route>
        
      <Route path='/welcome' element={<WelcomeScreen/>} />
      <Route path='/login' element={<LoginScreen/>}/>
      <Route path='/register' element={<RegisterScreen/>} />
      <Route path='/verify-email' element={<VerifyEmailScreen/>} />
      <Route path='/resend-email-verification' element={<ResendEmailVerificationScreen/>} />
      <Route path='/forgot-password' element={<ForgotPasswordScreen/>} />
      <Route path='/reset-password' element={<ResetPasswordScreen/>} />
      <Route path='/join-workspace' element={<JoinWorkspaceScreen/>} />
    </Routes>
  )
}


export default App