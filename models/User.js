const mongoose = require("mongoose");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cityRegex = /^[A-Za-z ]+$/;
const zipRegex = /^\d{5}-\d{4}$/;            // 12345-1234
const phoneRegex = /^\d-\d{3}-\d{3}-\d{4}$/; // 1-123-123-1234
const urlRegex = /^https?:\/\/.+/i;          // http or https

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"]
    },
    username: {
      type: String,
      required: [true, "username is required"],
      minlength: [4, "username must be at least 4 characters"],
      maxlength: [100, "username must be at most 100 characters"]
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      lowercase: true,
      match: [emailRegex, "email must be valid"]
    },
    address: {
      street: { type: String, required: [true, "address.street is required"] },
      suite: { type: String, required: [true, "address.suite is required"] },
      city: {
        type: String,
        required: [true, "address.city is required"],
        match: [cityRegex, "city must contain only alphabets and spaces"]
      },
      zipcode: {
        type: String,
        required: [true, "address.zipcode is required"],
        match: [zipRegex, "zipcode must match 12345-1234"]
      },
      geo: {
        lat: { type: String, required: [true, "address.geo.lat is required"] },
        lng: { type: String, required: [true, "address.geo.lng is required"] }
      }
    },
    phone: {
      type: String,
      required: [true, "phone is required"],
      match: [phoneRegex, "phone must match 1-123-123-1234"]
    },
    website: {
      type: String,
      required: [true, "website is required"],
      match: [urlRegex, "website must be a valid http/https URL"]
    },
    company: {
      name: { type: String, required: [true, "company.name is required"] },
      catchPhrase: { type: String, required: [true, "company.catchPhrase is required"] },
      bs: { type: String, required: [true, "company.bs is required"] }
    }
  },
  { timestamps: true }
);

// Make unique email errors cleaner
UserSchema.post("save", function (error, doc, next) {
  if (error?.code === 11000 && error?.keyPattern?.email) {
    return next(new Error("email must be unique"));
  }
  next(error);
});

module.exports = mongoose.model("User", UserSchema);
