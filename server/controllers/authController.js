const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sequelize = require('../config/db');
const User = require('../models/User');
const Organization = require('../models/Organization');

const register = async (req, res) => {
  // 1. Start a database transaction
  const t = await sequelize.transaction();

  try {
    const { orgName, userName, email, password } = req.body;

    // 2. Hash the password (Cost factor of 12 is highly secure)
    const hashedPassword = await bcrypt.hash(password, 12);

    // 3. Create the Organization (Attach the transaction 't')
    const organization = await Organization.create(
      { name: orgName },
      { transaction: t }
    );

    // 4. Create the User and link them to the new Organization
    // The first person to register the company is automatically the ADMIN
    const user = await User.create({
      name: userName,
      email: email,
      password: hashedPassword,
      role: 'ADMIN',
      organizationId: organization.id
    }, { transaction: t });

    // 5. If both succeed, commit the data to the database permanently
    await t.commit();

    // 6. Strip the password before sending the response back to the frontend
    user.password = undefined;

    res.status(201).json({
      status: 'success',
      data: {
        organization,
        user
      }
    });

  } catch (error) {
    // If ANY step fails, roll back the entire transaction (delete the org if it was made)
    await t.rollback();
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find the user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 2. Verify the password hash
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 3. Generate the JWT Access Pass
    const token = jwt.sign(
      { id: user.id, role: user.role, organizationId: user.organizationId },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    // 4. Send token to client
    res.status(200).json({
      status: 'success',
      token,
      user: { id: user.id, name: user.name, role: user.role }
    });

  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

module.exports = { register, login };