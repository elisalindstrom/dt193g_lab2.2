import mongoose from 'mongoose';

// Databaskoppling
const connect = async () => {
    try {
        await mongoose.connect(process.env.URI);
        console.log('Ansluten till MongoDB');
    } catch (err) {
        console.error('Fel vid anslutningen till MongoDB:' + err);
    }
};

export default connect;