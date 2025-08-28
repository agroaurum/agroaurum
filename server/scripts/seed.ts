import "dotenv/config";
import { connectDB, disconnectDB } from "../config/database";
import { User } from "../models/User";
import { Contact } from "../models/Contact";

const seedUsers = async () => {
  console.log("🌱 Seeding demo users...");

  // Check if users already exist
  const existingUsers = await User.countDocuments();
  if (existingUsers > 0) {
    console.log("👥 Users already exist, skipping user seeding");
    return;
  }

  const demoUsers = [
    {
      username: "admin",
      email: "admin@agrotrade.com",
      password: "admin123",
      firstName: "Admin",
      lastName: "User",
      role: "admin" as const
    },
    {
      username: "manager",
      email: "manager@agrotrade.com", 
      password: "manager123",
      firstName: "John",
      lastName: "Manager",
      role: "manager" as const
    }
  ];

  for (const userData of demoUsers) {
    const user = new User(userData);
    await user.save();
    console.log(`✅ Created user: ${userData.username} (${userData.role})`);
  }

  console.log("🎉 Demo users created successfully!");
};

const seedContacts = async () => {
  console.log("🌱 Seeding demo contacts...");

  // Check if contacts already exist
  const existingContacts = await Contact.countDocuments();
  if (existingContacts > 0) {
    console.log("📧 Contacts already exist, skipping contact seeding");
    return;
  }

  const sampleContacts = [
    {
      name: "Rajesh Kumar",
      email: "rajesh@exporters.in",
      phone: "+91 98765 43210",
      company: "Kumar Exports Ltd",
      inquiryType: "Bulk Purchase Inquiry",
      products: "Grains & Rice",
      quantity: "500 tons",
      message: "We are looking for premium quality 1121 Basmati Rice for export to UAE. Please provide FOB prices and delivery timeline. We need regular monthly supply of 500 tons.",
      status: "new" as const,
      priority: "high" as const,
      ipAddress: "203.122.45.67",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    {
      name: "Sarah Johnson",
      email: "s.johnson@globalfood.com",
      phone: "+1 555 123 4567",
      company: "Global Food Distributors",
      inquiryType: "Export Requirements",
      products: "Multiple Categories",
      quantity: "20 containers monthly",
      message: "We are interested in establishing a long-term partnership for importing various Indian agricultural products including spices, pulses, and rice. Looking for reliable suppliers with export experience.",
      status: "contacted" as const,
      priority: "high" as const,
      ipAddress: "72.14.192.0",
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"
    },
    {
      name: "Ahmed Al-Rashid",
      email: "ahmed@middleeasttrading.ae",
      phone: "+971 50 123 4567",
      company: "Middle East Trading Co",
      inquiryType: "Product Samples",
      products: "Dry Fruits & Nuts",
      quantity: "Sample order - 100kg each",
      message: "Please send samples of cashews, almonds, and dates. We are considering bulk orders for Ramadan season. Quality certificates required.",
      status: "in-progress" as const,
      priority: "medium" as const,
      ipAddress: "185.3.124.45",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    {
      name: "Maria Santos",
      email: "maria@organicfoods.br",
      phone: "+55 11 9876 5432",
      company: "Organic Foods Brazil",
      inquiryType: "Partnership Opportunity",
      products: "Fresh Fruits",
      quantity: "Regular supply",
      message: "We are interested in organic certification options for fruits and vegetables. Looking for sustainable sourcing partnership with Indian suppliers.",
      status: "new" as const,
      priority: "medium" as const,
      ipAddress: "177.19.140.22",
      userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36"
    },
    {
      name: "David Chen",
      email: "d.chen@asianmarkets.sg",
      phone: "+65 8123 4567",
      company: "Asian Markets Pte Ltd",
      inquiryType: "General Information",
      products: "Vegetables",
      quantity: "5 tons weekly",
      message: "Interested in fresh onion and potato supply during season. Please provide varieties available and shipping options to Singapore.",
      status: "completed" as const,
      priority: "low" as const,
      ipAddress: "103.28.254.162",
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15"
    },
    {
      name: "Elena Rodriguez",
      email: "elena@eurotrade.es",
      phone: "+34 91 234 5678",
      company: "Euro Trade Spain",
      inquiryType: "Bulk Purchase Inquiry",
      products: "Spices & Herbs",
      quantity: "10 tons",
      message: "Looking for premium quality turmeric, cardamom, and black pepper for European market. Need competitive pricing and quality certificates.",
      status: "contacted" as const,
      priority: "high" as const,
      ipAddress: "85.84.212.45",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    {
      name: "Michael Thompson",
      email: "m.thompson@usagrains.com",
      phone: "+1 312 555 9876",
      company: "USA Grains Import",
      inquiryType: "Custom Order",
      products: "Pulses & Lentils",
      quantity: "1000 tons",
      message: "Custom order for red lentils and yellow split peas. Need specific packaging requirements for US market. Urgent delivery needed.",
      status: "in-progress" as const,
      priority: "high" as const,
      ipAddress: "173.252.74.22",
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"
    }
  ];

  // Create contacts with timestamps spread over the last 2 weeks
  for (let i = 0; i < sampleContacts.length; i++) {
    const daysAgo = Math.floor(Math.random() * 14); // Random day in last 2 weeks
    const hoursAgo = Math.floor(Math.random() * 24); // Random hour
    const minutesAgo = Math.floor(Math.random() * 60); // Random minute

    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);
    createdAt.setHours(createdAt.getHours() - hoursAgo);
    createdAt.setMinutes(createdAt.getMinutes() - minutesAgo);

    const contact = new Contact({
      ...sampleContacts[i],
      createdAt,
      updatedAt: createdAt
    });

    await contact.save();
    console.log(`✅ Created contact: ${contact.name} from ${contact.company}`);
  }

  console.log("🎉 Demo contacts created successfully!");
};

const runSeeder = async () => {
  try {
    console.log("🚀 Starting database seeding...");
    
    await connectDB();
    await seedUsers();
    await seedContacts();
    
    console.log("🎉 Database seeding completed successfully!");
    console.log("\n📋 Demo User Credentials:");
    console.log("1. Admin User:");
    console.log("   Username: admin");
    console.log("   Password: admin123");
    console.log("   Role: Admin (full access)");
    console.log("\n2. Manager User:");
    console.log("   Username: manager");
    console.log("   Password: manager123");
    console.log("   Role: Manager (view/edit contacts)");
    
    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    await disconnectDB();
    process.exit(1);
  }
};

// Run seeder if called directly
if (require.main === module) {
  runSeeder();
}

export { runSeeder, seedUsers, seedContacts };
