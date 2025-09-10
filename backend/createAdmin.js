require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

    const email = 'admin@example.com';
    const password = 'adminpass';
    const passwordHash = await bcrypt.hash(password, 10);

    const exists = await User.findOne({ email });
    if (exists) {
      console.log('Admin already exists');
    } else {
      await User.create({ email, passwordHash, role: 'admin' });
      console.log(`Admin created → email: ${email}, password: ${password}`);
    }
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
