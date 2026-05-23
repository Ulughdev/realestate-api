import mongoose, { Schema } from "mongoose";
import {
  PropertyType,
  PropertyPurpose,
  PropertyStatus,
  PropertyCondition,
  HeatingType,
  FurnishedType,
} from "../libs/enums/property.enum";

const propertySchema = new Schema(
  {
    propertyType: {
      type: String,
      enum: PropertyType,
      required: true,
    },

    propertyPurpose: {
      type: String,
      enum: PropertyPurpose,
      required: true,
    },

    propertyStatus: {
      type: String,
      enum: PropertyStatus,
      default: PropertyStatus.ACTIVE,
    },

    propertyCondition: {
      type: String,
      enum: PropertyCondition,
      required: true,
    },

    propertyName: {
      type: String,
      required: true,
    },

    propertyDesc: {
      type: String,
    },

    propertyPrice: {
      type: Number,
      required: true,
    },

    propertyPricePerDay: {
      type: Number, // faqat DAILY uchun
    },

    propertyLocation: {
      type: String,
      required: true,
    },

    propertyAddress: {
      type: String,
      required: true,
    },

    propertyDistrict: {
      type: String,
    },

    propertyArea: {
      type: Number, // m²
      required: true,
    },

    propertyRooms: {
      type: Number,
    },

    propertyFloor: {
      type: Number,
    },

    propertyTotalFloors: {
      type: Number,
    },

    propertyHeating: {
      type: String,
      enum: HeatingType,
      default: HeatingType.NONE,
    },

    propertyFurnished: {
      type: String,
      enum: FurnishedType,
      default: FurnishedType.NONE,
    },

    propertyParking: {
      type: Boolean,
      default: false,
    },

    propertyBalcony: {
      type: Boolean,
      default: false,
    },

    propertyElevator: {
      type: Boolean,
      default: false,
    },

    propertyImages: {
      type: [String],
      default: [],
    },

    propertyViews: {
      type: Number,
      default: 0,
    },

    propertyLikes: {
      type: Number,
      default: 0,
    },

    memberId: {
      type: Schema.Types.ObjectId,
      ref: "Member",
      required: true,
    },
  },
  { timestamps: true },
);

propertySchema.index({
  propertyType: 1,
  propertyPurpose: 1,
  propertyStatus: 1,
});
propertySchema.index({ propertyLocation: 1, propertyDistrict: 1 });
propertySchema.index({ propertyPrice: 1 });
propertySchema.index({ memberId: 1 });
propertySchema.index({
  propertyName: "text",
  propertyDesc: "text",
  propertyAddress: "text",
});

export default mongoose.model("Property", propertySchema);
