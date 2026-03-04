const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://gayathridevadas27:gayathridevadas@cluster0.jw5km.mongodb.net/?appName=Cluster0')
  .then(() => {
    console.log('Connected!')
  })
  .catch((err) => console.log(err))