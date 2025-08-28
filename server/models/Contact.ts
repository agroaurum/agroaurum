import mongoose, { Document, Schema } from "mongoose";

export interface IContact extends Document {
  name: string;
  email: string;
  phone: string;
  company?: string;
  inquiryType: string;
  products?: string;
  quantity?: string;
  message: string;
  status: 'new' | 'contacted' | 'in-progress' | 'completed' | 'archived';
  priority: 'low' | 'medium' | 'high';
  assignedTo?: mongoose.Types.ObjectId;
  notes?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email"
      ]
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      trim: true
    },
    company: {
      type: String,
      trim: true,
      maxlength: [150, "Company name cannot exceed 150 characters"]
    },
    inquiryType: {
      type: String,
      required: [true, "Inquiry type is required"],
      enum: [
        'Bulk Purchase Inquiry',
        'Export Requirements',
        'Product Samples',
        'Partnership Opportunity',
        'General Information',
        'Custom Order'
      ]
    },
    products: {
      type: String,
      trim: true,
      enum: [
        '',
        'Fresh Fruits',
        'Vegetables',
        'Pulses & Lentils',
        'Grains & Rice',
        'Dry Fruits & Nuts',
        'Spices & Herbs',
        'Multiple Categories'
      ]
    },
    quantity: {
      type: String,
      trim: true,
      maxlength: [200, "Quantity description cannot exceed 200 characters"]
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      maxlength: [2000, "Message cannot exceed 2000 characters"]
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'in-progress', 'completed', 'archived'],
      default: 'new'
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, "Notes cannot exceed 1000 characters"]
    },
    ipAddress: {
      type: String,
      trim: true
    },
    userAgent: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Indexes for better query performance
ContactSchema.index({ status: 1, createdAt: -1 });
ContactSchema.index({ priority: 1, createdAt: -1 });
ContactSchema.index({ inquiryType: 1 });
ContactSchema.index({ email: 1 });
ContactSchema.index({ createdAt: -1 });

// Text search index
ContactSchema.index({
  name: 'text',
  email: 'text',
  company: 'text',
  message: 'text'
});

// Auto-set priority based on inquiry type
ContactSchema.pre('save', function(next) {
  if (this.isNew && !this.isModified('priority')) {
    if (this.inquiryType === 'Bulk Purchase Inquiry' || this.inquiryType === 'Export Requirements') {
      this.priority = 'high';
    } else if (this.inquiryType === 'General Information') {
      this.priority = 'low';
    } else {
      this.priority = 'medium';
    }
  }
  next();
});

export const Contact = mongoose.model<IContact>("Contact", ContactSchema);
