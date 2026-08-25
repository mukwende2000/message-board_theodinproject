const { Router } = require('express')

const messages = [
    {
        id: `message${new Date().getUTCMilliseconds()}`,
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        id: `gibershi`,
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
]

const indexRouter = Router()
indexRouter.get("/", (req, res) => {
    res.render('index', { messages })
})

indexRouter.get('/messages/:id', (req, res) => {
    const message = messages.find(message => message.id === req.params.id)
    res.render('MessageDetails.ejs', { message })
})

indexRouter.post('/new', (req, res) => {
    const { user, text } = req.body
    console.log(user, text)
    const id = `message${new Date().getUTCMilliseconds()
        }`
    messages.push({ id, text, user, added: new Date() })
    res.redirect('/')
})

module.exports = indexRouter

