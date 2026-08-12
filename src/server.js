require('dotenv').config();

const app = require('./app');
const ConnectDB = require('./config/connectDB');

ConnectDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
