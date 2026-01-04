import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "subscription name is required"],
      trim: true,
      minLength: 2,
      maxLength: 100,
    },
    price: {
      type: Number,
      required: [true, "subscription price is required"],
      min: [0, "price must be greater than 0"],
    },
    currency: {
      type: String,
      enum: ["USD", "INR", "GBP", "EUR"],
      default: "USD",
    },
    frequency: {
      type: String,
      enum: ["weekly", "monthly", "daily", "yearly"],
    },
    catogory: {
      type: String,
      enum: [
        "sports",
        "news",
        "entertainment",
        "lifestyle",
        "technology",
        "finance",
        "politics",
        "other",
      ],
      required: true,
    },
    paymentMethod: {
      type: String,
      trim: true,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "expired", "cancelled"],
      default: "active",
    },
    startDate: {
      type: Date,
      required: true,
      //enough arrow fuction because we use current feild value
      validate: {
        validator: (value) => value <= new Date(),
        mesaage: "message must be in past",
      },
    },
    renewalDate: {
      type: Date,
      validate: {
        //we use normal function because we need outside feild in same document(this.startdate)
        validator: function (value) {
          return value > this.startDate;
        },
        mesaage: "Renewal date must be after the start date",
      },
    },
    //this feild is come from user model to identify who's subscription is this
    //this create relationship this collection and user collection (like a forign key)
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, //index used to improve perfomance Search faster,Scale better
    },
  },
  { timestamps: true }
);

//auto calcaulate if renewal is missing
//====its like a prehook middleware used to check renewal before we save this document
subscriptionSchema.pre("save", function (next) {
  const renewalPeriod = {
    daily: 1,
    weekly: 7,
    monthly: 30,
    yearly: 365,
  };

  if (!this.renewalDate) {
    this.renewalDate = new Date(this.startDate);
    this.renewalDate.setDate(
      this.renewalDate.getDate() + renewalPeriod[this.frequency]
    );
  }

  //auto update if status if renewal is passed
  if (this.renewalDate < new Date()) {
    this.status = "expired";
  }

  next;
});

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;
