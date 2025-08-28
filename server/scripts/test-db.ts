import "dotenv/config";
import { connectDB, disconnectDB } from "../config/database";
import { User } from "../models/User";

const testDatabase = async () => {
  try {
    console.log("🔍 Testing database connection...");
    
    await connectDB();
    console.log("✅ Database connected successfully");

    // Test user creation
    console.log("🔍 Testing user operations...");
    
    // Check if admin user exists
    const adminUser = await User.findOne({ username: "admin" });
    
    if (adminUser) {
      console.log("✅ Admin user found:", {
        username: adminUser.username,
        email: adminUser.email,
        role: adminUser.role,
        isActive: adminUser.isActive
      });
      
      // Test password comparison
      console.log("🔍 Testing password verification...");
      const isPasswordValid = await adminUser.comparePassword("admin123");
      console.log("✅ Password verification:", isPasswordValid ? "SUCCESS" : "FAILED");
      
    } else {
      console.log("❌ Admin user not found. Please run 'pnpm seed' first.");
    }

    // Test user count
    const userCount = await User.countDocuments();
    console.log(`📊 Total users in database: ${userCount}`);

    console.log("🎉 Database test completed successfully!");
    
  } catch (error) {
    console.error("❌ Database test failed:", error);
  } finally {
    await disconnectDB();
    process.exit(0);
  }
};

// Run test if called directly
if (require.main === module) {
  testDatabase();
}

export { testDatabase };
