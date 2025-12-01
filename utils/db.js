const mongoose = require('mongoose');
// mongoose.pluralize(null);

mongoose.connect('mongodb://127.0.0.1:27017/dapodik', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
});

// // menambah 1 data
// const contact1 = new Contact({
//     nama: 'Sari',
//     nohp: '0812098123',
//     email: 'sari@gmail.com',
// });

// //simpan ke collection
// contact1.save().then((contact) => console.log(contact));