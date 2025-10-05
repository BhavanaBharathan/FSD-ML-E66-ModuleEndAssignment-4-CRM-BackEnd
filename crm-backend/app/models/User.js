const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true }, // store hashed
  role:     { type: String, enum: ['admin','agent','viewer'], default: 'agent' },
  createdAt:{ type: Date, default: Date.now }
});

// Hash password before save
UserSchema.pre('save', async function(next){
  if (!this.isModified('password')) return next();
  const saltRounds = parseInt(process.env.SALT_ROUNDS || '12', 10);
  this.password = await bcrypt.hash(this.password, saltRounds);
  next();
});

UserSchema.methods.comparePassword = function(candidate){
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', UserSchema);
