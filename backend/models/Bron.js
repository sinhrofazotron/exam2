const {Schema , model} = require('mongoose')

const Bron = new Schema({
    man :{
        type: Number,
        require: true
    },
    date :{
        type:Date,
        requiretrue: true
    },
    name :{
        type: String,
        require:true
    },
    number :{
        type: Number,
        require: true
    }
})

module.exports = model('Bron', Bron) 