-- Rental and PG Finder - Sample Seed Data
-- All names, emails, and phone numbers below are fictional demo data.
-- NOTE: Replace password_hash placeholders with real bcrypt hashes in Phase 2
-- once Node.js is available.

USE rental_pg_finder;

-- Amenities
INSERT IGNORE INTO amenities (id, name) VALUES
  (1, 'Wi-Fi'),
  (2, 'AC'),
  (3, 'Parking'),
  (4, 'Power Backup'),
  (5, 'Laundry'),
  (6, 'CCTV'),
  (7, 'Drinking Water'),
  (8, 'Attached Washroom'),
  (9, 'Study Table'),
  (10, 'Cupboard');

-- Users (1 admin, 2 owners, 2 tenants)
INSERT IGNORE INTO users (id, full_name, email, phone, password_hash, role, is_active) VALUES
  (1, 'System Admin', 'admin@rentalfinder.in', '9000000001', '$2b$10$PHASE2_REPLACE_HASH_ADMIN', 'admin', 1),
  (2, 'Rajesh Patil', 'rajesh.patil@example.in', '9000000002', '$2b$10$PHASE2_REPLACE_HASH_OWNER1', 'owner', 1),
  (3, 'Priya Nair', 'priya.nair@example.in', '9000000003', '$2b$10$PHASE2_REPLACE_HASH_OWNER2', 'owner', 1),
  (4, 'Amit Sharma', 'amit.sharma@example.in', '9000000004', '$2b$10$PHASE2_REPLACE_HASH_TENANT1', 'tenant', 1),
  (5, 'Sneha Kulkarni', 'sneha.kulkarni@example.in', '9000000005', '$2b$10$PHASE2_REPLACE_HASH_TENANT2', 'tenant', 1);

-- Listings (7 approved, 2 pending, 1 rejected)
INSERT IGNORE INTO listings (
  id, owner_id, title, description, property_type, sharing_type, gender_preference,
  furnishing, food_available, rent, deposit, city, locality, address,
  available_from, is_available, approval_status, rejection_reason
) VALUES
  (1, 2, 'Furnished Single Room near FC Road',
   'Quiet single room with balcony and attached washroom, 5 minutes walk from Fergusson College Road and bus stop.',
   'room', 'single', 'male', 'furnished', 'optional', 9500, 20000,
   'Pune', 'Shivajinagar', 'Lane 4, Near Goodluck Chowk, Shivajinagar', '2026-12-01', 1, 'approved', NULL),

  (2, 2, 'Comfort Girls PG with Meals in Kothrud',
   'Well-maintained PG for female students and working professionals. Homely breakfast and dinner included daily.',
   'pg', 'double', 'female', 'furnished', 'included', 8500, 15000,
   'Pune', 'Kothrud', 'Plot 18, Near Paud Road, Kothrud', '2026-12-05', 1, 'approved', NULL),

  (3, 2, '1 BHK Semi-Furnished Flat in Wakad',
   'Bright 1 BHK flat with modular kitchen, lift access, and covered two-wheeler parking near IT park.',
   'flat', 'entire', 'any', 'semi_furnished', 'none', 16000, 35000,
   'Pune', 'Wakad', 'Flat 304, Sai Heights, Wakad', '2027-01-01', 1, 'approved', NULL),

  (4, 3, 'Triple Sharing Boys PG in BTM Layout',
   'Budget-friendly PG close to bus stand and metro feeder route. Daily housekeeping and high-speed Wi-Fi.',
   'pg', 'triple', 'male', 'furnished', 'included', 6500, 12000,
   'Bengaluru', 'BTM Layout', '12th Main, 2nd Stage, BTM Layout', '2026-12-10', 1, 'approved', NULL),

  (5, 3, 'Furnished Studio Room in Koramangala',
   'Private room suitable for working professionals. Walking distance to offices and grocery stores.',
   'room', 'single', 'any', 'furnished', 'none', 14500, 30000,
   'Bengaluru', 'Koramangala', '4th Block, Near Sony World Signal, Koramangala', '2026-12-15', 1, 'approved', NULL),

  (6, 3, 'Double Sharing PG in Madhapur',
   'Clean AC and non-AC options available near HITEC City metro station. Veg and non-veg meals optional.',
   'pg', 'double', 'any', 'furnished', 'optional', 9000, 18000,
   'Hyderabad', 'Madhapur', 'Road 36, Near Cyber Towers, Madhapur', '2026-12-20', 1, 'approved', NULL),

  (7, 2, '2 BHK Flat near Andheri West Station',
   'Spacious 2 BHK flat with good ventilation and 24-hour water supply. Ideal for flatmates or small family.',
   'flat', 'entire', 'any', 'semi_furnished', 'none', 38000, 100000,
   'Mumbai', 'Andheri West', 'B-502, Green Park CHS, Andheri West', '2027-01-05', 1, 'approved', NULL),

  (8, 3, 'Private Room in Hinjewadi Phase 1',
   'Newly painted single room in a 2 BHK shared apartment near IT companies.',
   'room', 'single', 'female', 'semi_furnished', 'none', 10500, 20000,
   'Pune', 'Hinjewadi', 'Phase 1, Near Rajiv Gandhi Infotech Park', '2027-01-10', 1, 'pending', NULL),

  (9, 2, 'Boys PG near Gachibowli Circle',
   'Double sharing PG with power backup and RO drinking water.',
   'pg', 'double', 'male', 'furnished', 'included', 8000, 15000,
   'Hyderabad', 'Gachibowli', 'Plot 7, Telecom Nagar, Gachibowli', '2027-01-12', 1, 'pending', NULL),

  (10, 3, 'Shared Room in Dadar East',
   'Compact shared room close to railway station.',
   'room', 'triple', 'male', 'unfurnished', 'none', 7000, 14000,
   'Mumbai', 'Dadar East', 'Building 9, Near Naigaon Cross Road', '2026-12-28', 0, 'rejected', 'Incomplete address details provided. Please update with landmark.');

-- Listing amenities
INSERT IGNORE INTO listing_amenities (listing_id, amenity_id) VALUES
  (1, 1), (1, 4), (1, 7), (1, 8), (1, 9), (1, 10),
  (2, 1), (2, 5), (2, 6), (2, 7), (2, 10),
  (3, 3), (3, 4), (3, 6), (3, 8),
  (4, 1), (4, 5), (4, 6), (4, 7),
  (5, 1), (5, 2), (5, 4), (5, 8), (5, 9), (5, 10),
  (6, 1), (6, 2), (6, 3), (6, 6), (6, 7),
  (7, 3), (7, 4), (7, 6), (7, 8),
  (8, 1), (8, 3), (8, 7), (8, 10),
  (9, 1), (9, 4), (9, 6), (9, 7);

-- Saved listings
INSERT IGNORE INTO saved_listings (tenant_id, listing_id) VALUES
  (4, 1),
  (4, 4),
  (5, 2);

-- Sample enquiries
INSERT IGNORE INTO enquiries (id, listing_id, tenant_id, message, owner_reply, status, replied_at) VALUES
  (1, 1, 4, 'Hi, is the single room still available from 1st December? Can I visit on Saturday?',
   'Yes, it is available. You can visit between 10 AM and 6 PM on Saturday.', 'replied', '2026-12-20 14:30:00'),
  (2, 2, 5, 'Are electricity charges included in the ₹8,500 monthly rent?',
   NULL, 'open', NULL);

-- Sample reviews
INSERT IGNORE INTO reviews (id, listing_id, tenant_id, rating, comment) VALUES
  (1, 1, 4, 4, 'Clean room and very convenient location near FC Road. Water supply is good.'),
  (2, 2, 5, 5, 'Safe locality and homely food. Owner responds promptly to maintenance requests.');

-- Sample report
INSERT IGNORE INTO reports (id, listing_id, reporter_id, reason, details, status) VALUES
  (1, 7, 4, 'Rent mismatch', 'Need admin verification whether maintenance is included in the listed rent.', 'pending');
