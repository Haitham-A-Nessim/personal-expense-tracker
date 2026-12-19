const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const User = require('../models/user')



router.post('/users', async (req,res)=> {
    const user = new User(req.body)

    try {
        await user.save()
        const token = await user.generateToken()

        res.status(201).send({user,token})
    }catch(error){
    res.status(400).send({error:error.message})
    }
})


router.post('/login', async (req,res)=>{
    try {
        const user = await User.findByCredentials(req.body.email, req.body.password)
        const token = await user.generateToken()
        res.send({user, token})
    } catch (error) {
        res.status(400).send({error:error.message})
    }
})
router.get('/profile', auth, async (req,res)=>{
    res.send(req.user)
})

router.patch('/profile', auth , async (req, res)=> {
    const updates = Object.keys(req.body)
    const allowedUpdates = ['username','age','monthlyBudget','password']

    const isValidOperation = updates.every((update)=>{
        return allowedUpdates.includes(update)
    })
    if(!isValidOperation){
        return res.status(400).send({error:'Invalid updates'})
    }

    try {
        updates.forEach((update)=>{
            req.user[update] = req.body[update]
        })
        await req.user.save()
        res.send(req.user)
    }catch (error){
        res.status(400).send({error:error.message})
    }
})


router.delete('/profile', auth, async(req,res)=>{
    try {
        await req.user.deleteOne()
        res.send(req.user)
    }catch (error){
        res.status(500).send({error:error.message})
    }
})

router.delete('/logout', auth, async (req, res) => {
    try {
        req.user.tokens = req.user.tokens.filter((token) => {
            return token !== req.token
        })

        await req.user.save()
        res.send()

    } catch(error) {
        res.status(500).send({ error: error.message })
    }
})

router.delete('/logoutAll', auth, async (req, res) => {
    try {
        req.user.tokens = []
        await req.user.save()
        res.send()

    } catch (error) {
        res.status(500).send({ error: error.message })
    }
})



module.exports = router