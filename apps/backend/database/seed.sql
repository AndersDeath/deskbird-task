-- DeskBird Database Seeding Script
-- This script creates initial users for the application

-- Check if admin user already exists
DO $$
BEGIN
    -- Only proceed if admin user doesn't exist
    IF NOT EXISTS (SELECT 1 FROM users WHERE email = 'admin@deskbird.com') THEN
        -- Insert admin user
        INSERT INTO users (id, email, password, "firstName", "lastName", role, "createdAt", "updatedAt")
        VALUES (
            gen_random_uuid(),
            'admin@deskbird.com',
            '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- 'password' hashed with bcrypt
            'Admin',
            'User',
            'admin',
            NOW(),
            NOW()
        );

        RAISE NOTICE 'Admin user created successfully!';
        RAISE NOTICE 'Email: admin@deskbird.com';
        RAISE NOTICE 'Password: password';
    ELSE
        RAISE NOTICE 'Admin user already exists. Skipping admin creation.';
    END IF;
END $$;

-- Check if regular user already exists
DO $$
BEGIN
    -- Only proceed if regular user doesn't exist
    IF NOT EXISTS (SELECT 1 FROM users WHERE email = 'user@deskbird.com') THEN
        -- Insert regular user
        INSERT INTO users (id, email, password, "firstName", "lastName", role, "createdAt", "updatedAt")
        VALUES (
            gen_random_uuid(),
            'user@deskbird.com',
            '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- 'password' hashed with bcrypt
            'Regular',
            'User',
            'user',
            NOW(),
            NOW()
        );

        RAISE NOTICE 'Regular user created successfully!';
        RAISE NOTICE 'Email: user@deskbird.com';
        RAISE NOTICE 'Password: password';
    ELSE
        RAISE NOTICE 'Regular user already exists. Skipping regular user creation.';
    END IF;
END $$;

-- Display completion message
DO $$
BEGIN
    RAISE NOTICE 'Database seeding completed successfully!';
END $$;
