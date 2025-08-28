import { RequestHandler } from "express";
import { Contact } from "../models/Contact";
import { User } from "../models/User";
import { ContactFormData, ContactApiResponse, ContactListResponse, ContactFilters } from "@shared/contact";
import { AuthRequest } from "../middleware/auth";

export const handleContactSubmission: RequestHandler = async (req, res) => {
  try {
    const formData: ContactFormData = req.body;
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.inquiryType || !formData.message) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      } as ContactApiResponse);
    }

    // Get client info
    const ipAddress = req.ip || req.connection.remoteAddress || '';
    const userAgent = req.get('User-Agent') || '';

    // Create new contact submission
    const newContact = new Contact({
      ...formData,
      ipAddress,
      userAgent
    });

    await newContact.save();

    // Populate assignedTo field for response
    await newContact.populate('assignedTo', 'username firstName lastName');

    const response: ContactApiResponse = {
      success: true,
      message: "Contact form submitted successfully",
      data: {
        _id: newContact._id.toString(),
        name: newContact.name,
        email: newContact.email,
        phone: newContact.phone,
        company: newContact.company,
        inquiryType: newContact.inquiryType,
        products: newContact.products,
        quantity: newContact.quantity,
        message: newContact.message,
        status: newContact.status,
        priority: newContact.priority,
        assignedTo: newContact.assignedTo ? {
          _id: newContact.assignedTo._id.toString(),
          username: newContact.assignedTo.username,
          firstName: newContact.assignedTo.firstName,
          lastName: newContact.assignedTo.lastName
        } : undefined,
        notes: newContact.notes,
        ipAddress: newContact.ipAddress,
        userAgent: newContact.userAgent,
        createdAt: newContact.createdAt.toISOString(),
        updatedAt: newContact.updatedAt.toISOString()
      }
    };

    res.json(response);
  } catch (error) {
    console.error("Contact submission error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    } as ContactApiResponse);
  }
};

export const handleGetContacts: RequestHandler = async (req: AuthRequest, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const filters: ContactFilters = {
      status: req.query.status as string,
      inquiryType: req.query.inquiryType as string,
      products: req.query.products as string,
      priority: req.query.priority as string,
      dateFrom: req.query.dateFrom as string,
      dateTo: req.query.dateTo as string,
      search: req.query.search as string
    };

    // Build filter query
    const filterQuery: any = {};

    if (filters.status) {
      filterQuery.status = filters.status;
    }
    if (filters.inquiryType) {
      filterQuery.inquiryType = filters.inquiryType;
    }
    if (filters.products) {
      filterQuery.products = filters.products;
    }
    if (filters.priority) {
      filterQuery.priority = filters.priority;
    }
    if (filters.dateFrom || filters.dateTo) {
      filterQuery.createdAt = {};
      if (filters.dateFrom) {
        filterQuery.createdAt.$gte = new Date(filters.dateFrom);
      }
      if (filters.dateTo) {
        filterQuery.createdAt.$lte = new Date(filters.dateTo);
      }
    }
    if (filters.search) {
      filterQuery.$text = { $search: filters.search };
    }

    // Get total count
    const total = await Contact.countDocuments(filterQuery);

    // Get paginated contacts
    const contacts = await Contact.find(filterQuery)
      .populate('assignedTo', 'username firstName lastName')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    // Format response
    const contactsData = contacts.map(contact => ({
      _id: contact._id.toString(),
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      company: contact.company,
      inquiryType: contact.inquiryType,
      products: contact.products,
      quantity: contact.quantity,
      message: contact.message,
      status: contact.status,
      priority: contact.priority,
      assignedTo: contact.assignedTo ? {
        _id: contact.assignedTo._id.toString(),
        username: contact.assignedTo.username,
        firstName: contact.assignedTo.firstName,
        lastName: contact.assignedTo.lastName
      } : undefined,
      notes: contact.notes,
      ipAddress: contact.ipAddress,
      userAgent: contact.userAgent,
      createdAt: contact.createdAt.toISOString(),
      updatedAt: contact.updatedAt.toISOString()
    }));

    const response: ContactListResponse = {
      success: true,
      data: contactsData,
      total,
      page,
      limit
    };

    res.json(response);
  } catch (error) {
    console.error("Get contacts error:", error);
    res.status(500).json({
      success: false,
      data: [],
      total: 0,
      page: 1,
      limit: 10
    } as ContactListResponse);
  }
};

export const handleUpdateContactStatus: RequestHandler = async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { status, priority, assignedTo, notes } = req.body;

    // Validate ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID"
      } as ContactApiResponse);
    }

    const contact = await Contact.findById(id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact submission not found"
      } as ContactApiResponse);
    }

    // Update fields
    if (status) contact.status = status;
    if (priority) contact.priority = priority;
    if (assignedTo !== undefined) {
      // Validate user exists if assignedTo is provided
      if (assignedTo) {
        const user = await User.findById(assignedTo);
        if (!user) {
          return res.status(400).json({
            success: false,
            message: "Assigned user not found"
          } as ContactApiResponse);
        }
      }
      contact.assignedTo = assignedTo || undefined;
    }
    if (notes !== undefined) contact.notes = notes;

    await contact.save();
    await contact.populate('assignedTo', 'username firstName lastName');

    const response: ContactApiResponse = {
      success: true,
      message: "Contact submission updated successfully",
      data: {
        _id: contact._id.toString(),
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        company: contact.company,
        inquiryType: contact.inquiryType,
        products: contact.products,
        quantity: contact.quantity,
        message: contact.message,
        status: contact.status,
        priority: contact.priority,
        assignedTo: contact.assignedTo ? {
          _id: contact.assignedTo._id.toString(),
          username: contact.assignedTo.username,
          firstName: contact.assignedTo.firstName,
          lastName: contact.assignedTo.lastName
        } : undefined,
        notes: contact.notes,
        ipAddress: contact.ipAddress,
        userAgent: contact.userAgent,
        createdAt: contact.createdAt.toISOString(),
        updatedAt: contact.updatedAt.toISOString()
      }
    };

    res.json(response);
  } catch (error) {
    console.error("Update contact error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    } as ContactApiResponse);
  }
};

export const handleDeleteContact: RequestHandler = async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID"
      } as ContactApiResponse);
    }

    const contact = await Contact.findByIdAndDelete(id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact submission not found"
      } as ContactApiResponse);
    }

    res.json({
      success: true,
      message: "Contact submission deleted successfully"
    } as ContactApiResponse);
  } catch (error) {
    console.error("Delete contact error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    } as ContactApiResponse);
  }
};

export const handleGetContactStats: RequestHandler = async (req: AuthRequest, res) => {
  try {
    const totalContacts = await Contact.countDocuments();
    const newContacts = await Contact.countDocuments({ status: 'new' });
    const inProgressContacts = await Contact.countDocuments({ status: 'in-progress' });
    const completedContacts = await Contact.countDocuments({ status: 'completed' });
    
    // Contacts this week
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const thisWeekContacts = await Contact.countDocuments({
      createdAt: { $gte: weekAgo }
    });

    // Priority breakdown
    const highPriority = await Contact.countDocuments({ priority: 'high' });
    const mediumPriority = await Contact.countDocuments({ priority: 'medium' });
    const lowPriority = await Contact.countDocuments({ priority: 'low' });

    res.json({
      success: true,
      stats: {
        total: totalContacts,
        new: newContacts,
        inProgress: inProgressContacts,
        completed: completedContacts,
        thisWeek: thisWeekContacts,
        priority: {
          high: highPriority,
          medium: mediumPriority,
          low: lowPriority
        }
      }
    });
  } catch (error) {
    console.error("Get contact stats error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
