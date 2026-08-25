const express = require('express')
const path = require('path')
const indexRouter = require('./routes/indexRouter')
const newRouter = require('./routes/newRouter')
const morgan = require('morgan')

const app = express()

app.set('view engine', 'ejs')
app.set('views', 'views')

app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))
app.use('/', indexRouter)
app.use('/', newRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`)
})