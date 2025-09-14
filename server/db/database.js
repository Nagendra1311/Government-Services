const mongoose = require('mongoose');

const Connection = async () => {
    try {
        await mongoose.connect('mongodb+srv://sahajpotal:Ram1234@sarkaripotal.moh3kzv.mongodb.net/?retryWrites=true&w=majority&appName=sarkaripotal');
        console.log(`Database Connected Successfully`);
    } catch (error) {
        console.log(error);

    }
}
module.exports = Connection;
