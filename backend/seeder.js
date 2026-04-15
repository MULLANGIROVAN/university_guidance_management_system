const mongoose = require('mongoose');
const University = require('./models/University');

const universities = [
    // Australia (7 universities)
    {
        name: "University of Melbourne",
        country: "Australia",
        location: "Melbourne, Victoria",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 45000,
        minimumCGPA: 7.5,
        ranking: 1,
        description: "Leading research university in Australia"
    },
    {
        name: "University of Sydney",
        country: "Australia",
        location: "Sydney, New South Wales",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 48000,
        minimumCGPA: 7.0,
        ranking: 2,
        description: "Australia's first university"
    },
    {
        name: "Monash University",
        country: "Australia",
        location: "Melbourne, Victoria",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Chemical"],
        tuitionFeesPerYear: 52000,
        minimumCGPA: 7.5,
        ranking: 3,
        description: "Largest university in Australia"
    },
    {
        name: "Australian National University",
        country: "Australia",
        location: "Canberra, ACT",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 47000,
        minimumCGPA: 8.0,
        ranking: 4,
        description: "National research university"
    },
    {
        name: "University of New South Wales",
        country: "Australia",
        location: "Sydney, New South Wales",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 44000,
        minimumCGPA: 7.0,
        ranking: 5,
        description: "Leading engineering university"
    },
    {
        name: "University of Queensland",
        country: "Australia",
        location: "Brisbane, Queensland",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Chemical"],
        tuitionFeesPerYear: 42000,
        minimumCGPA: 7.0,
        ranking: 6,
        description: "Research-intensive university"
    },
    {
        name: "University of Western Australia",
        country: "Australia",
        location: "Perth, Western Australia",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 39000,
        minimumCGPA: 6.5,
        ranking: 7,
        description: "Western Australia's oldest university"
    },

    // USA (7 universities)
    {
        name: "Massachusetts Institute of Technology",
        country: "USA",
        location: "Cambridge, Massachusetts",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 58000,
        minimumCGPA: 8.5,
        ranking: 1,
        description: "World's leading technical institute"
    },
    {
        name: "Stanford University",
        country: "USA",
        location: "Stanford, California",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 57000,
        minimumCGPA: 8.5,
        ranking: 2,
        description: "Silicon Valley's premier university"
    },
    {
        name: "Harvard University",
        country: "USA",
        location: "Cambridge, Massachusetts",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 55000,
        minimumCGPA: 8.0,
        ranking: 3,
        description: "Ivy League research university"
    },
    {
        name: "California Institute of Technology",
        country: "USA",
        location: "Pasadena, California",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 60000,
        minimumCGPA: 9.0,
        ranking: 4,
        description: "Premier science and engineering institute"
    },
    {
        name: "University of California, Berkeley",
        country: "USA",
        location: "Berkeley, California",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 45000,
        minimumCGPA: 7.5,
        ranking: 5,
        description: "Top public research university"
    },
    {
        name: "Carnegie Mellon University",
        country: "USA",
        location: "Pittsburgh, Pennsylvania",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 56000,
        minimumCGPA: 8.0,
        ranking: 6,
        description: "Leading computer science university"
    },
    {
        name: "Georgia Institute of Technology",
        country: "USA",
        location: "Atlanta, Georgia",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 33000,
        minimumCGPA: 7.0,
        ranking: 7,
        description: "Top public engineering university"
    },

    // UK (7 universities)
    {
        name: "University of Oxford",
        country: "UK",
        location: "Oxford, England",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 38000,
        minimumCGPA: 8.0,
        ranking: 1,
        description: "Oldest university in the English-speaking world"
    },
    {
        name: "University of Cambridge",
        country: "UK",
        location: "Cambridge, England",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 37000,
        minimumCGPA: 8.0,
        ranking: 2,
        description: "World-renowned research university"
    },
    {
        name: "Imperial College London",
        country: "UK",
        location: "London, England",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 35000,
        minimumCGPA: 7.5,
        ranking: 3,
        description: "Leading science and engineering university"
    },
    {
        name: "University College London",
        country: "UK",
        location: "London, England",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 32000,
        minimumCGPA: 7.0,
        ranking: 4,
        description: "London's leading multidisciplinary university"
    },
    {
        name: "University of Edinburgh",
        country: "UK",
        location: "Edinburgh, Scotland",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 28000,
        minimumCGPA: 7.0,
        ranking: 5,
        description: "Scotland's leading university"
    },
    {
        name: "University of Manchester",
        country: "UK",
        location: "Manchester, England",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Chemical"],
        tuitionFeesPerYear: 27000,
        minimumCGPA: 6.5,
        ranking: 6,
        description: "Major research university"
    },
    {
        name: "King's College London",
        country: "UK",
        location: "London, England",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 30000,
        minimumCGPA: 7.0,
        ranking: 7,
        description: "Leading London university"
    },

    // Canada (7 universities)
    {
        name: "University of Toronto",
        country: "Canada",
        location: "Toronto, Ontario",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 42000,
        minimumCGPA: 7.5,
        ranking: 1,
        description: "Canada's leading research university"
    },
    {
        name: "University of British Columbia",
        country: "Canada",
        location: "Vancouver, British Columbia",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 38000,
        minimumCGPA: 7.0,
        ranking: 2,
        description: "West Coast's premier university"
    },
    {
        name: "McGill University",
        country: "Canada",
        location: "Montreal, Quebec",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Chemical"],
        tuitionFeesPerYear: 35000,
        minimumCGPA: 7.0,
        ranking: 3,
        description: "Leading research-intensive university"
    },
    {
        name: "University of Waterloo",
        country: "Canada",
        location: "Waterloo, Ontario",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 33000,
        minimumCGPA: 7.5,
        ranking: 4,
        description: "Canada's innovation university"
    },
    {
        name: "University of Alberta",
        country: "Canada",
        location: "Edmonton, Alberta",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Chemical"],
        tuitionFeesPerYear: 28000,
        minimumCGPA: 6.5,
        ranking: 5,
        description: "Leading research university in Western Canada"
    },
    {
        name: "McMaster University",
        country: "Canada",
        location: "Hamilton, Ontario",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 30000,
        minimumCGPA: 6.5,
        ranking: 6,
        description: "Research-intensive university"
    },
    {
        name: "University of Calgary",
        country: "Canada",
        location: "Calgary, Alberta",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Chemical"],
        tuitionFeesPerYear: 26000,
        minimumCGPA: 6.5,
        ranking: 7,
        description: "Leading energy research university"
    },

    // Germany (7 universities)
    {
        name: "Technical University of Munich",
        country: "Germany",
        location: "Munich, Bavaria",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 15000,
        minimumCGPA: 7.0,
        ranking: 1,
        description: "Germany's leading technical university"
    },
    {
        name: "RWTH Aachen University",
        country: "Germany",
        location: "Aachen, North Rhine-Westphalia",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 12000,
        minimumCGPA: 6.5,
        ranking: 2,
        description: "Leading engineering university in Europe"
    },
    {
        name: "Heidelberg University",
        country: "Germany",
        location: "Heidelberg, Baden-Württemberg",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 13000,
        minimumCGPA: 7.0,
        ranking: 3,
        description: "Germany's oldest university"
    },
    {
        name: "Humboldt University of Berlin",
        country: "Germany",
        location: "Berlin",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 11000,
        minimumCGPA: 6.5,
        ranking: 4,
        description: "Berlin's premier university"
    },
    {
        name: "Technical University of Berlin",
        country: "Germany",
        location: "Berlin",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 14000,
        minimumCGPA: 7.0,
        ranking: 5,
        description: "Berlin's leading technical university"
    },
    {
        name: "University of Stuttgart",
        country: "Germany",
        location: "Stuttgart, Baden-Württemberg",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 10000,
        minimumCGPA: 6.0,
        ranking: 6,
        description: "Leading engineering university"
    },
    {
        name: "University of Hamburg",
        country: "Germany",
        location: "Hamburg",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 12000,
        minimumCGPA: 6.5,
        ranking: 7,
        description: "Northern Germany's largest university"
    },

    // Singapore (7 universities)
    {
        name: "National University of Singapore",
        country: "Singapore",
        location: "Singapore",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 35000,
        minimumCGPA: 7.5,
        ranking: 1,
        description: "Singapore's flagship university"
    },
    {
        name: "Nanyang Technological University",
        country: "Singapore",
        location: "Singapore",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 32000,
        minimumCGPA: 7.0,
        ranking: 2,
        description: "Leading technical university"
    },
    {
        name: "Singapore Management University",
        country: "Singapore",
        location: "Singapore",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Civil", "Other"],
        tuitionFeesPerYear: 28000,
        minimumCGPA: 6.5,
        ranking: 3,
        description: "Premier business and management university"
    },
    {
        name: "Singapore University of Technology and Design",
        country: "Singapore",
        location: "Singapore",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 30000,
        minimumCGPA: 7.0,
        ranking: 4,
        description: "New generation design-focused university"
    },
    {
        name: "Singapore Institute of Technology",
        country: "Singapore",
        location: "Singapore",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 25000,
        minimumCGPA: 6.0,
        ranking: 5,
        description: "Applied learning university"
    },
    {
        name: "Singapore University of Social Sciences",
        country: "Singapore",
        location: "Singapore",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Civil", "Other"],
        tuitionFeesPerYear: 22000,
        minimumCGPA: 6.0,
        ranking: 6,
        description: "Applied social sciences university"
    },
    {
        name: "James Cook University Singapore",
        country: "Singapore",
        location: "Singapore",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 24000,
        minimumCGPA: 6.0,
        ranking: 7,
        description: "Australian university campus in Singapore"
    },

    // Ireland (7 universities)
    {
        name: "Trinity College Dublin",
        country: "Ireland",
        location: "Dublin",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 28000,
        minimumCGPA: 7.0,
        ranking: 1,
        description: "Ireland's premier university"
    },
    {
        name: "University College Dublin",
        country: "Ireland",
        location: "Dublin",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 25000,
        minimumCGPA: 6.5,
        ranking: 2,
        description: "Ireland's largest university"
    },
    {
        name: "University College Cork",
        country: "Ireland",
        location: "Cork",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Chemical"],
        tuitionFeesPerYear: 22000,
        minimumCGPA: 6.5,
        ranking: 3,
        description: "Leading research university in Ireland"
    },
    {
        name: "National University of Ireland Galway",
        country: "Ireland",
        location: "Galway",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 20000,
        minimumCGPA: 6.0,
        ranking: 4,
        description: "West Ireland's premier university"
    },
    {
        name: "University of Limerick",
        country: "Ireland",
        location: "Limerick",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Mechanical", "Civil"],
        tuitionFeesPerYear: 21000,
        minimumCGPA: 6.0,
        ranking: 5,
        description: "Cooperative education leader"
    },
    {
        name: "Dublin City University",
        country: "Ireland",
        location: "Dublin",
        degreeType: "Bachelor",
        courses: ["CSE", "ECE", "Mechanical", "Electrical"],
        tuitionFeesPerYear: 23000,
        minimumCGPA: 6.5,
        ranking: 6,
        description: "Innovation-focused university"
    },
    {
        name: "Maynooth University",
        country: "Ireland",
        location: "Maynooth, County Kildare",
        degreeType: "Master",
        courses: ["CSE", "ECE", "Civil", "Other"],
        tuitionFeesPerYear: 19000,
        minimumCGPA: 6.0,
        ranking: 7,
        description: "Fastest growing university in Ireland"
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/university-guidance');
        console.log('Connected to MongoDB');

        // Clear existing universities
        await University.deleteMany({});
        console.log('Cleared existing universities');

        // Insert universities
        await University.insertMany(universities);
        console.log(`Inserted ${universities.length} universities`);

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
