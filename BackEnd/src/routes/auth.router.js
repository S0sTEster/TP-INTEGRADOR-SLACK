import express from 'express'
import { login, register, verifyEmail, resendVerificationEmail, forgotPassword, resetPassword } from '../controllers/auth.controller.js'

const auth_router = express.Router()

auth_router.post('/register', register)

auth_router.post('/login', login)

auth_router.post('/forgot-password', forgotPassword)

auth_router.post('/reset-password', resetPassword)

auth_router.get('/verify-email', verifyEmail)

auth_router.get('/verify-email/:email/resend', resendVerificationEmail)

auth_router.get('/verify-email/:verify_email_token', verifyEmail)

export default auth_router
