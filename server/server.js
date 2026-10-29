require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/db');

require('./models/Organization');
require('./models/User');
require('./models/Project');
require('./models/Task');

const PORT = process.env.PORT || 5000;

sequelize.authenticate()
  .then(() => {
    console.log('MySQL Database Connected Successfully.');
    
    return sequelize.sync({ alter: true }); 
  })
  .then(() => {
    console.log('All database tables synchronized successfully.');
    
    app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection or sync failed:', error.message);
    process.exit(1);
  });