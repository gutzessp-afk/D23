import { Router } from 'express'

import { requireAuth } from '../middleware/auth.js'

const router = Router()

// Ruta temporal de verificación. Se elimina en la fase 4.
router.get('/ping', requireAuth, (req, res) => {
  res.json({ ok: true, user: req.user })
})

export default router
