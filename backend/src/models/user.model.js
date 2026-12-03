
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username required!'],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email required!'],
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'Password required!'],
        trim: true
    },
    verified: {
        type: Boolean,
        default: false
    },
    passwordChangedAt: {
        type: Date,
        default: null
    }
}, { timestamps: true });

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;

    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (userPass) {
    return await bcrypt.compare(userPass, this.password);
};

const userModel = mongoose.model('users', userSchema);

export default userModel;
