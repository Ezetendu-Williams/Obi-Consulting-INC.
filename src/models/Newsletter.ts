import * as validator from "validator";
import mongoose, { Document, Schema, Model } from "mongoose";

interface INewsletter extends Document {
  emails: string[];
  createdAt: Date;
}

const newsletterSchema: Schema<INewsletter> = new Schema(
  {
    emails: {
      type: [String],
      required: true,
      validate: {
        validator: function (email: string) {
          return validator.isEmail(email);
        },
        message: "Enter a valid email",
      },
    },
  },
  { timestamps: true }
);

const Newsletter: Model<INewsletter> =
  mongoose.models.newsletterSchema ||
  mongoose.model<INewsletter>("Newsletter", newsletterSchema);

export default Newsletter;
