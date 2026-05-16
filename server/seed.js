const mongoose = require('mongoose');
const User = require('./models/User');
const Goal = require('./models/Goal');
const Department = require('./models/Department');
require('dotenv').config();

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Clearing database...');
        await User.deleteMany({});
        await Goal.deleteMany({});
        await Department.deleteMany({});

        console.log('Creating departments...');
        const dept1 = await Department.create({ name: 'Engineering', description: 'Product development and R&D' });
        const dept2 = await Department.create({ name: 'Marketing', description: 'Brand and growth' });

        console.log('Creating users...');
        const admin = await User.create({
            name: 'HR Admin',
            email: 'admin@company.com',
            password: 'password123',
            role: 'admin'
        });

        const manager = await User.create({
            name: 'John Manager',
            email: 'manager@company.com',
            password: 'password123',
            role: 'manager',
            department: dept1._id
        });

        const employee = await User.create({
            name: 'Alex Employee',
            email: 'employee@company.com',
            password: 'password123',
            role: 'employee',
            department: dept1._id,
            manager: manager._id
        });

        console.log('Creating sample goals...');
        await Goal.create([
            {
                title: 'Infrastructure Modernization',
                description: 'Migrate legacy services to cloud-native architecture',
                uomType: 'Percentage',
                target: 100,
                weightage: 30,
                deadline: new Date('2026-12-31'),
                owner: employee._id,
                status: 'Approved',
                locked: true,
                kpiCategory: 'Technical'
            },
            {
                title: 'Code Quality Improvement',
                description: 'Increase unit test coverage across core modules',
                uomType: 'Numeric Min',
                target: 80,
                weightage: 20,
                deadline: new Date('2026-09-30'),
                owner: employee._id,
                status: 'Pending Approval',
                kpiCategory: 'Quality'
            }
        ]);

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seed();
