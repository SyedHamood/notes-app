const express = require('express')
const controls = require('../controllers/control')

const router = express.Router();


//Middleware
router.use(controls.auth)

//Routes


router.get('/',controls.send)

router.post('/create/post',controls.create)

router.get("/:id",controls.get_noteByID);

router.delete("/:id/delete", controls.dlt);


router.post("/:id/fav", (req, res) => {
  res.send(`FAVORITING ${req.params.id}`);
});

module.exports = router;