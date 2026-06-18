const express =require('express')
const router = express.Router();
const musicController = require("../controllers/music.controllers")
const authMiddleware = require("../middlewares/auth.middleware")
const multer = require('multer')
const upload = multer({storage : multer.memoryStorage()})

router.post('/upload',authMiddleware.authArtist, upload.single("music"),musicController.createMusic)

router.post('/album',authMiddleware.authArtist, musicController.createAlbum)

router.get('/',authMiddleware.authUser, musicController.getAllMusics)
router.get('/album',authMiddleware.authUser, musicController.getAllAlbum)
router.get('/album/:albumId',authMiddleware.authUser , musicController.getAlbumById)
module.exports = router 