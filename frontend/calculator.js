document.addEventListener('DOMContentLoaded', function() {
    const notification = document.getElementById('notification');
    const logoutBtn = document.getElementById('logoutBtn');
    const calculateBtn = document.getElementById('calculateCost');
    const compareBtn = document.getElementById('compareUniversities');
    const loadUniversityBtn = document.getElementById('loadUniversity');

    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'signin.html';
        return;
    }

    // Show notification
    function showNotification(message, type) {
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';

        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }

    // Sample university data with realistic values (same as guidance.js)
    const sampleUniversities = [
        {
            _id: 'uni1',
            name: 'Massachusetts Institute of Technology',
            location: 'Cambridge',
            country: 'USA',
            degreeType: 'Master',
            courses: ['Computer Science', 'Engineering', 'Physics'],
            tuitionFeesPerYear: 55800,
            minimumCGPA: 3.8,
            ranking: 1,
            type: 'University',
            description: 'World-renowned institute of technology and research.',
            additionalCosts: {
                visaCost: 160,
                flightCost: 1200,
                healthInsurance: 2500,
                booksSupplies: 1200
            }
        },
        {
            _id: 'uni2',
            name: 'University of Toronto',
            location: 'Toronto',
            country: 'Canada',
            degreeType: 'Bachelor',
            courses: ['Medicine', 'Law', 'Business'],
            tuitionFeesPerYear: 28680,
            minimumCGPA: 3.6,
            ranking: 18,
            type: 'University',
            description: 'Leading Canadian university with comprehensive programs.',
            additionalCosts: {
                visaCost: 150,
                flightCost: 800,
                healthInsurance: 756,
                booksSupplies: 1000
            }
        },
        {
            _id: 'uni3',
            name: 'University of Oxford',
            location: 'Oxford',
            country: 'UK',
            degreeType: 'Master',
            courses: ['History', 'Literature', 'Philosophy'],
            tuitionFeesPerYear: 26850,
            minimumCGPA: 3.7,
            ranking: 2,
            type: 'University',
            description: 'Historic and prestigious university with global reputation.',
            additionalCosts: {
                visaCost: 348,
                flightCost: 900,
                healthInsurance: 800,
                booksSupplies: 900
            }
        },
        {
            _id: 'uni4',
            name: 'University of Melbourne',
            location: 'Melbourne',
            country: 'Australia',
            degreeType: 'Bachelor',
            courses: ['Science', 'Arts', 'Commerce'],
            tuitionFeesPerYear: 31280,
            minimumCGPA: 3.3,
            ranking: 25,
            type: 'University',
            description: 'Top Australian university with diverse academic offerings.',
            additionalCosts: {
                visaCost: 650,
                flightCost: 1500,
                healthInsurance: 2000,
                booksSupplies: 800
            }
        },
        {
            _id: 'uni5',
            name: 'Technical University of Munich',
            location: 'Munich',
            country: 'Germany',
            degreeType: 'Master',
            courses: ['Engineering', 'Computer Science', 'Physics'],
            tuitionFeesPerYear: 12200,
            minimumCGPA: 3.4,
            ranking: 50,
            type: 'University',
            description: 'Leading German technical university with strong research focus.',
            additionalCosts: {
                visaCost: 75,
                flightCost: 1000,
                healthInsurance: 1200,
                booksSupplies: 600
            }
        }
    ];

    // Sample college data - All 77 colleges from guidance.js
    const sampleColleges = [
        // USA Colleges (11)
        {
            _id: 'college1',
            name: 'Community College of Technology',
            location: 'San Francisco',
            country: 'USA',
            degreeType: 'Associate',
            courses: ['Computer Science', 'Business', 'Healthcare'],
            tuitionFeesPerYear: 8000,
            minimumCGPA: 2.5,
            ranking: 450,
            type: 'College',
            description: 'A comprehensive community college offering technical and professional programs.',
            additionalCosts: {
                visaCost: 160,
                flightCost: 1200,
                healthInsurance: 2500,
                booksSupplies: 1200
            }
        },
        {
            _id: 'college2',
            name: 'New York Business Institute',
            location: 'New York',
            country: 'USA',
            degreeType: 'Diploma',
            courses: ['Business Management', 'Accounting', 'International Business'],
            tuitionFeesPerYear: 12000,
            minimumCGPA: 2.8,
            ranking: 420,
            type: 'College',
            description: 'Premier business institute in the heart of New York City.'
        },
        {
            _id: 'college3',
            name: 'Los Angeles Arts College',
            location: 'Los Angeles',
            country: 'USA',
            degreeType: 'Associate',
            courses: ['Graphic Design', 'Film Production', 'Music'],
            tuitionFeesPerYear: 10000,
            minimumCGPA: 2.6,
            ranking: 440,
            type: 'College',
            description: 'Creative arts college focused on entertainment industry careers.'
        },
        {
            _id: 'college4',
            name: 'Chicago Technical College',
            location: 'Chicago',
            country: 'USA',
            degreeType: 'Certificate',
            courses: ['Welding', 'CNC Machining', 'Industrial Maintenance'],
            tuitionFeesPerYear: 7000,
            minimumCGPA: 2.3,
            ranking: 460,
            type: 'College',
            description: 'Hands-on technical training for skilled trades.'
        },
        {
            _id: 'college5',
            name: 'Miami Healthcare College',
            location: 'Miami',
            country: 'USA',
            degreeType: 'Diploma',
            courses: ['Nursing Assistant', 'Medical Billing', 'Pharmacy Tech'],
            tuitionFeesPerYear: 9000,
            minimumCGPA: 2.7,
            ranking: 430,
            type: 'College',
            description: 'Specialized healthcare education and training.'
        },
        {
            _id: 'college6',
            name: 'Seattle IT College',
            location: 'Seattle',
            country: 'USA',
            degreeType: 'Associate',
            courses: ['Software Development', 'Cybersecurity', 'Data Analytics'],
            tuitionFeesPerYear: 11000,
            minimumCGPA: 2.9,
            ranking: 410,
            type: 'College',
            description: 'Technology-focused college in the tech hub of Seattle.'
        },
        {
            _id: 'college7',
            name: 'Boston Language Institute',
            location: 'Boston',
            country: 'USA',
            degreeType: 'Certificate',
            courses: ['English as Second Language', 'Translation Studies', 'Linguistics'],
            tuitionFeesPerYear: 8500,
            minimumCGPA: 2.5,
            ranking: 470,
            type: 'College',
            description: 'Comprehensive language education for international students.'
        },
        {
            _id: 'college8',
            name: 'Dallas Business College',
            location: 'Dallas',
            country: 'USA',
            degreeType: 'Diploma',
            courses: ['Marketing', 'Entrepreneurship', 'Supply Chain Management'],
            tuitionFeesPerYear: 9500,
            minimumCGPA: 2.6,
            ranking: 445,
            type: 'College',
            description: 'Business education with focus on Texas industries.'
        },
        {
            _id: 'college9',
            name: 'Phoenix Culinary Arts College',
            location: 'Phoenix',
            country: 'USA',
            degreeType: 'Certificate',
            courses: ['Culinary Arts', 'Baking & Pastry', 'Restaurant Management'],
            tuitionFeesPerYear: 8000,
            minimumCGPA: 2.4,
            ranking: 465,
            type: 'College',
            description: 'Professional culinary education and hospitality training.'
        },
        {
            _id: 'college10',
            name: 'Denver Engineering College',
            location: 'Denver',
            country: 'USA',
            degreeType: 'Associate',
            courses: ['Civil Engineering Tech', 'Mechanical Design', 'Environmental Tech'],
            tuitionFeesPerYear: 10500,
            minimumCGPA: 2.8,
            ranking: 425,
            type: 'College',
            description: 'Engineering technology programs with industry partnerships.'
        },
        {
            _id: 'college11',
            name: 'Portland Digital Media College',
            location: 'Portland',
            country: 'USA',
            degreeType: 'Diploma',
            courses: ['Web Design', 'Animation', 'Game Development'],
            tuitionFeesPerYear: 9800,
            minimumCGPA: 2.7,
            ranking: 435,
            type: 'College',
            description: 'Creative digital media education for modern careers.'
        },

        // Canada Colleges (11)
        {
            _id: 'college12',
            name: 'Toronto Business College',
            location: 'Toronto',
            country: 'Canada',
            degreeType: 'Diploma',
            courses: ['Business Administration', 'Marketing', 'Finance'],
            tuitionFeesPerYear: 12000,
            minimumCGPA: 2.8,
            ranking: 380,
            type: 'College',
            description: 'Specialized business college focused on practical business education.'
        },
        {
            _id: 'college13',
            name: 'Vancouver Technical Institute',
            location: 'Vancouver',
            country: 'Canada',
            degreeType: 'Certificate',
            courses: ['Web Development', 'Network Administration', 'IT Support'],
            tuitionFeesPerYear: 10000,
            minimumCGPA: 2.6,
            ranking: 390,
            type: 'College',
            description: 'Technical education with focus on IT and computing.'
        },
        {
            _id: 'college14',
            name: 'Montreal Arts & Design College',
            location: 'Montreal',
            country: 'Canada',
            degreeType: 'Diploma',
            courses: ['Graphic Design', 'Fashion Design', 'Interior Design'],
            tuitionFeesPerYear: 11000,
            minimumCGPA: 2.7,
            ranking: 385,
            type: 'College',
            description: 'Creative arts education in bilingual environment.'
        },
        {
            _id: 'college15',
            name: 'Calgary Business College',
            location: 'Calgary',
            country: 'Canada',
            degreeType: 'Certificate',
            courses: ['Project Management', 'Human Resources', 'Accounting'],
            tuitionFeesPerYear: 9500,
            minimumCGPA: 2.5,
            ranking: 395,
            type: 'College',
            description: 'Business programs tailored for Alberta industries.'
        },
        {
            _id: 'college16',
            name: 'Ottawa Healthcare College',
            location: 'Ottawa',
            country: 'Canada',
            degreeType: 'Diploma',
            courses: ['Medical Office Administration', 'Healthcare Management', 'Nursing'],
            tuitionFeesPerYear: 13000,
            minimumCGPA: 2.9,
            ranking: 375,
            type: 'College',
            description: 'Healthcare education with clinical partnerships.'
        },
        {
            _id: 'college17',
            name: 'Edmonton Engineering College',
            location: 'Edmonton',
            country: 'Canada',
            degreeType: 'Associate',
            courses: ['Petroleum Engineering Tech', 'Mechanical Engineering', 'Civil Engineering'],
            tuitionFeesPerYear: 11500,
            minimumCGPA: 2.8,
            ranking: 380,
            type: 'College',
            description: 'Engineering programs aligned with oil and gas industry.'
        },
        {
            _id: 'college18',
            name: 'Quebec Language College',
            location: 'Quebec City',
            country: 'Canada',
            degreeType: 'Certificate',
            courses: ['French Language', 'English Literature', 'Translation'],
            tuitionFeesPerYear: 8000,
            minimumCGPA: 2.4,
            ranking: 400,
            type: 'College',
            description: 'Language education in historic French-speaking city.'
        },
        {
            _id: 'college19',
            name: 'Winnipeg Agricultural College',
            location: 'Winnipeg',
            country: 'Canada',
            degreeType: 'Diploma',
            courses: ['Agricultural Science', 'Food Technology', 'Farm Management'],
            tuitionFeesPerYear: 9000,
            minimumCGPA: 2.5,
            ranking: 398,
            type: 'College',
            description: 'Agricultural education for modern farming practices.'
        },
        {
            _id: 'college20',
            name: 'Halifax Maritime College',
            location: 'Halifax',
            country: 'Canada',
            degreeType: 'Certificate',
            courses: ['Marine Engineering', 'Navigation', 'Fisheries Management'],
            tuitionFeesPerYear: 10000,
            minimumCGPA: 2.6,
            ranking: 387,
            type: 'College',
            description: 'Maritime education on Canada\'s Atlantic coast.'
        },
        {
            _id: 'college21',
            name: 'Victoria Tourism College',
            location: 'Victoria',
            country: 'Canada',
            degreeType: 'Diploma',
            courses: ['Hospitality Management', 'Tourism Operations', 'Event Planning'],
            tuitionFeesPerYear: 10500,
            minimumCGPA: 2.7,
            ranking: 382,
            type: 'College',
            description: 'Tourism and hospitality education in beautiful British Columbia.'
        },
        {
            _id: 'college22',
            name: 'Saskatchewan Polytechnic College',
            location: 'Saskatoon',
            country: 'Canada',
            degreeType: 'Associate',
            courses: ['Nursing', 'Engineering Technology', 'Business'],
            tuitionFeesPerYear: 11000,
            minimumCGPA: 2.8,
            ranking: 378,
            type: 'College',
            description: 'Comprehensive polytechnic education for central Canada.'
        },

        // UK Colleges (11)
        {
            _id: 'college23',
            name: 'London Arts College',
            location: 'London',
            country: 'UK',
            degreeType: 'Bachelor',
            courses: ['Fine Arts', 'Design', 'Photography'],
            tuitionFeesPerYear: 15000,
            minimumCGPA: 3.0,
            ranking: 320,
            type: 'College',
            description: 'Premier institution for creative arts and design education.'
        },
        {
            _id: 'college24',
            name: 'Manchester Technical College',
            location: 'Manchester',
            country: 'UK',
            degreeType: 'Diploma',
            courses: ['Engineering', 'Computer Science', 'Business Studies'],
            tuitionFeesPerYear: 12000,
            minimumCGPA: 2.7,
            ranking: 340,
            type: 'College',
            description: 'Technical education in England\'s industrial heartland.'
        },
        {
            _id: 'college25',
            name: 'Birmingham Business College',
            location: 'Birmingham',
            country: 'UK',
            degreeType: 'Certificate',
            courses: ['Accounting', 'Marketing', 'Management'],
            tuitionFeesPerYear: 11000,
            minimumCGPA: 2.6,
            ranking: 350,
            type: 'College',
            description: 'Business education in the UK\'s second city.'
        },
        {
            _id: 'college26',
            name: 'Glasgow Creative College',
            location: 'Glasgow',
            country: 'UK',
            degreeType: 'Diploma',
            courses: ['Digital Media', 'Music Production', 'Film Studies'],
            tuitionFeesPerYear: 13000,
            minimumCGPA: 2.8,
            ranking: 335,
            type: 'College',
            description: 'Creative arts education in Scotland\'s cultural capital.'
        },
        {
            _id: 'college27',
            name: 'Liverpool Maritime College',
            location: 'Liverpool',
            country: 'UK',
            degreeType: 'Certificate',
            courses: ['Marine Studies', 'Logistics', 'Port Management'],
            tuitionFeesPerYear: 10000,
            minimumCGPA: 2.5,
            ranking: 360,
            type: 'College',
            description: 'Maritime education in historic port city.'
        },
        {
            _id: 'college28',
            name: 'Bristol Technology College',
            location: 'Bristol',
            country: 'UK',
            degreeType: 'Associate',
            courses: ['Software Engineering', 'Cybersecurity', 'Data Science'],
            tuitionFeesPerYear: 14000,
            minimumCGPA: 2.9,
            ranking: 325,
            type: 'College',
            description: 'Technology education in UK\'s tech hub.'
        },
        {
            _id: 'college29',
            name: 'Edinburgh Medical College',
            location: 'Edinburgh',
            country: 'UK',
            degreeType: 'Diploma',
            courses: ['Healthcare Support', 'Medical Laboratory', 'Nursing'],
            tuitionFeesPerYear: 13500,
            minimumCGPA: 3.0,
            ranking: 330,
            type: 'College',
            description: 'Healthcare education in Scotland\'s capital.'
        },
        {
            _id: 'college30',
            name: 'Cardiff Media College',
            location: 'Cardiff',
            country: 'UK',
            degreeType: 'Certificate',
            courses: ['Journalism', 'Broadcasting', 'Digital Content'],
            tuitionFeesPerYear: 11500,
            minimumCGPA: 2.6,
            ranking: 345,
            type: 'College',
            description: 'Media education in Wales\' capital city.'
        },
        {
            _id: 'college31',
            name: 'Newcastle Engineering College',
            location: 'Newcastle',
            country: 'UK',
            degreeType: 'Diploma',
            courses: ['Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering'],
            tuitionFeesPerYear: 12500,
            minimumCGPA: 2.7,
            ranking: 338,
            type: 'College',
            description: 'Engineering education in England\'s northeast.'
        },
        {
            _id: 'college32',
            name: 'Sheffield Business College',
            location: 'Sheffield',
            country: 'UK',
            degreeType: 'Certificate',
            courses: ['Business Administration', 'Finance', 'Human Resources'],
            tuitionFeesPerYear: 10500,
            minimumCGPA: 2.5,
            ranking: 355,
            type: 'College',
            description: 'Business education in Yorkshire\'s steel city.'
        },
        {
            _id: 'college33',
            name: 'Nottingham Design College',
            location: 'Nottingham',
            country: 'UK',
            degreeType: 'Associate',
            courses: ['Graphic Design', 'Product Design', 'Architecture'],
            tuitionFeesPerYear: 12000,
            minimumCGPA: 2.8,
            ranking: 342,
            type: 'College',
            description: 'Design education in England\'s creative midlands.'
        },

        // Australia Colleges (11)
        {
            _id: 'college34',
            name: 'Sydney Technical College',
            location: 'Sydney',
            country: 'Australia',
            degreeType: 'Diploma',
            courses: ['Engineering', 'IT', 'Hospitality'],
            tuitionFeesPerYear: 10000,
            minimumCGPA: 2.7,
            ranking: 410,
            type: 'College',
            description: 'Leading technical college offering industry-relevant programs.'
        },
        {
            _id: 'college35',
            name: 'Melbourne Business College',
            location: 'Melbourne',
            country: 'Australia',
            degreeType: 'Certificate',
            courses: ['Business Management', 'Marketing', 'International Trade'],
            tuitionFeesPerYear: 11000,
            minimumCGPA: 2.6,
            ranking: 405,
            type: 'College',
            description: 'Business education in Australia\'s cultural capital.'
        },
        {
            _id: 'college36',
            name: 'Brisbane Healthcare College',
            location: 'Brisbane',
            country: 'Australia',
            degreeType: 'Diploma',
            courses: ['Nursing', 'Aged Care', 'Community Services'],
            tuitionFeesPerYear: 12000,
            minimumCGPA: 2.8,
            ranking: 400,
            type: 'College',
            description: 'Healthcare education in Queensland\'s capital.'
        },
        {
            _id: 'college37',
            name: 'Perth Mining College',
            location: 'Perth',
            country: 'Australia',
            degreeType: 'Certificate',
            courses: ['Mining Engineering', 'Geology', 'Heavy Equipment Operation'],
            tuitionFeesPerYear: 13000,
            minimumCGPA: 2.5,
            ranking: 415,
            type: 'College',
            description: 'Mining education in Western Australia\'s resource hub.'
        },
        {
            _id: 'college38',
            name: 'Adelaide Agricultural College',
            location: 'Adelaide',
            country: 'Australia',
            degreeType: 'Diploma',
            courses: ['Agricultural Science', 'Wine Making', 'Farm Management'],
            tuitionFeesPerYear: 9500,
            minimumCGPA: 2.4,
            ranking: 420,
            type: 'College',
            description: 'Agricultural education in Australia\'s wine region.'
        },
        {
            _id: 'college39',
            name: 'Canberra Government College',
            location: 'Canberra',
            country: 'Australia',
            degreeType: 'Certificate',
            courses: ['Public Administration', 'Policy Studies', 'Government Relations'],
            tuitionFeesPerYear: 10000,
            minimumCGPA: 2.7,
            ranking: 408,
            type: 'College',
            description: 'Government and public policy education in capital city.'
        },
        {
            _id: 'college40',
            name: 'Gold Coast Tourism College',
            location: 'Gold Coast',
            country: 'Australia',
            degreeType: 'Diploma',
            courses: ['Hospitality Management', 'Tourism', 'Event Management'],
            tuitionFeesPerYear: 10500,
            minimumCGPA: 2.6,
            ranking: 412,
            type: 'College',
            description: 'Tourism education in Australia\'s holiday destination.'
        },
        {
            _id: 'college41',
            name: 'Hobart Maritime College',
            location: 'Hobart',
            country: 'Australia',
            degreeType: 'Certificate',
            courses: ['Marine Studies', 'Aquaculture', 'Navigation'],
            tuitionFeesPerYear: 9000,
            minimumCGPA: 2.5,
            ranking: 418,
            type: 'College',
            description: 'Maritime education in Tasmania\'s port city.'
        },
        {
            _id: 'college42',
            name: 'Darwin Tropical College',
            location: 'Darwin',
            country: 'Australia',
            degreeType: 'Diploma',
            courses: ['Tropical Agriculture', 'Environmental Science', 'Indigenous Studies'],
            tuitionFeesPerYear: 8500,
            minimumCGPA: 2.4,
            ranking: 425,
            type: 'College',
            description: 'Specialized education in Australia\'s tropical north.'
        },
        {
            _id: 'college43',
            name: 'Newcastle Engineering College',
            location: 'Newcastle',
            country: 'Australia',
            degreeType: 'Associate',
            courses: ['Mechanical Engineering', 'Civil Engineering', 'Mining Technology'],
            tuitionFeesPerYear: 11500,
            minimumCGPA: 2.8,
            ranking: 402,
            type: 'College',
            description: 'Engineering education in industrial New South Wales.'
        },
        {
            _id: 'college44',
            name: 'Geelong Arts College',
            location: 'Geelong',
            country: 'Australia',
            degreeType: 'Certificate',
            courses: ['Visual Arts', 'Music', 'Performing Arts'],
            tuitionFeesPerYear: 8000,
            minimumCGPA: 2.5,
            ranking: 422,
            type: 'College',
            description: 'Arts education in Victoria\'s coastal city.'
        },

        // Germany Colleges (11)
        {
            _id: 'college45',
            name: 'Berlin Language College',
            location: 'Berlin',
            country: 'Germany',
            degreeType: 'Certificate',
            courses: ['German Language', 'English Literature', 'Translation'],
            tuitionFeesPerYear: 6000,
            minimumCGPA: 2.5,
            ranking: 480,
            type: 'College',
            description: 'Specialized language college with international focus.'
        },
        {
            _id: 'college46',
            name: 'Munich Engineering College',
            location: 'Munich',
            country: 'Germany',
            degreeType: 'Diploma',
            courses: ['Mechanical Engineering', 'Automotive Technology', 'Industrial Design'],
            tuitionFeesPerYear: 8000,
            minimumCGPA: 2.8,
            ranking: 470,
            type: 'College',
            description: 'Engineering education in Germany\'s technology hub.'
        },
        {
            _id: 'college47',
            name: 'Frankfurt Business College',
            location: 'Frankfurt',
            country: 'Germany',
            degreeType: 'Certificate',
            courses: ['Banking & Finance', 'International Business', 'Economics'],
            tuitionFeesPerYear: 7500,
            minimumCGPA: 2.7,
            ranking: 475,
            type: 'College',
            description: 'Business education in Germany\'s financial capital.'
        },
        {
            _id: 'college48',
            name: 'Hamburg Maritime College',
            location: 'Hamburg',
            country: 'Germany',
            degreeType: 'Diploma',
            courses: ['Marine Engineering', 'Logistics', 'Port Management'],
            tuitionFeesPerYear: 7000,
            minimumCGPA: 2.6,
            ranking: 485,
            type: 'College',
            description: 'Maritime education in Germany\'s largest port city.'
        },
        {
            _id: 'college49',
            name: 'Cologne Media College',
            location: 'Cologne',
            country: 'Germany',
            degreeType: 'Certificate',
            courses: ['Media Production', 'Journalism', 'Digital Marketing'],
            tuitionFeesPerYear: 6500,
            minimumCGPA: 2.5,
            ranking: 490,
            type: 'College',
            description: 'Media education in Germany\'s media hub.'
        },
        {
            _id: 'college50',
            name: 'Stuttgart Automotive College',
            location: 'Stuttgart',
            country: 'Germany',
            degreeType: 'Diploma',
            courses: ['Automotive Engineering', 'Mechanical Design', 'Manufacturing'],
            tuitionFeesPerYear: 8500,
            minimumCGPA: 2.9,
            ranking: 465,
            type: 'College',
            description: 'Automotive education in Germany\'s car manufacturing center.'
        },
        {
            _id: 'college51',
            name: 'Düsseldorf Fashion College',
            location: 'Düsseldorf',
            country: 'Germany',
            degreeType: 'Certificate',
            courses: ['Fashion Design', 'Textile Technology', 'Brand Management'],
            tuitionFeesPerYear: 7000,
            minimumCGPA: 2.6,
            ranking: 480,
            type: 'College',
            description: 'Fashion education in Germany\'s fashion capital.'
        },
        {
            _id: 'college52',
            name: 'Leipzig Music College',
            location: 'Leipzig',
            country: 'Germany',
            degreeType: 'Diploma',
            courses: ['Classical Music', 'Music Production', 'Music Theory'],
            tuitionFeesPerYear: 6000,
            minimumCGPA: 2.5,
            ranking: 495,
            type: 'College',
            description: 'Music education in Germany\'s cultural city.'
        },
        {
            _id: 'college53',
            name: 'Dresden IT College',
            location: 'Dresden',
            country: 'Germany',
            degreeType: 'Certificate',
            courses: ['Software Development', 'IT Security', 'Network Administration'],
            tuitionFeesPerYear: 7500,
            minimumCGPA: 2.8,
            ranking: 475,
            type: 'College',
            description: 'IT education in Germany\'s Silicon Saxony region.'
        },
        {
            _id: 'college54',
            name: 'Bremen Renewable Energy College',
            location: 'Bremen',
            country: 'Germany',
            degreeType: 'Diploma',
            courses: ['Renewable Energy', 'Environmental Technology', 'Sustainable Engineering'],
            tuitionFeesPerYear: 8000,
            minimumCGPA: 2.7,
            ranking: 468,
            type: 'College',
            description: 'Renewable energy education in Germany\'s green city.'
        },
        {
            _id: 'college55',
            name: 'Hanover Medical College',
            location: 'Hanover',
            country: 'Germany',
            degreeType: 'Certificate',
            courses: ['Medical Technology', 'Healthcare Administration', 'Nursing'],
            tuitionFeesPerYear: 7000,
            minimumCGPA: 2.6,
            ranking: 482,
            type: 'College',
            description: 'Medical education in Lower Saxony\'s capital.'
        },

        // Singapore Colleges (11)
        {
            _id: 'college56',
            name: 'Singapore Business College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Diploma',
            courses: ['Business Administration', 'International Trade', 'Finance'],
            tuitionFeesPerYear: 15000,
            minimumCGPA: 2.8,
            ranking: 350,
            type: 'College',
            description: 'Business education in Asia\'s financial hub.'
        },
        {
            _id: 'college57',
            name: 'Singapore Technology College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Certificate',
            courses: ['Information Technology', 'Engineering', 'Biotechnology'],
            tuitionFeesPerYear: 14000,
            minimumCGPA: 2.9,
            ranking: 345,
            type: 'College',
            description: 'Technology education in Singapore\'s innovation hub.'
        },
        {
            _id: 'college58',
            name: 'Singapore Hospitality College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Diploma',
            courses: ['Hotel Management', 'Tourism', 'Culinary Arts'],
            tuitionFeesPerYear: 13000,
            minimumCGPA: 2.7,
            ranking: 355,
            type: 'College',
            description: 'Hospitality education in Asia\'s tourism gateway.'
        },
        {
            _id: 'college59',
            name: 'Singapore Design College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Certificate',
            courses: ['Graphic Design', 'Interior Design', 'Fashion Design'],
            tuitionFeesPerYear: 12000,
            minimumCGPA: 2.6,
            ranking: 360,
            type: 'College',
            description: 'Design education in Singapore\'s creative district.'
        },
        {
            _id: 'college60',
            name: 'Singapore Maritime College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Diploma',
            courses: ['Marine Engineering', 'Logistics', 'Port Management'],
            tuitionFeesPerYear: 16000,
            minimumCGPA: 2.8,
            ranking: 340,
            type: 'College',
            description: 'Maritime education in world\'s busiest port.'
        },
        {
            _id: 'college61',
            name: 'Singapore Healthcare College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Certificate',
            courses: ['Nursing', 'Medical Technology', 'Healthcare Management'],
            tuitionFeesPerYear: 14500,
            minimumCGPA: 2.9,
            ranking: 342,
            type: 'College',
            description: 'Healthcare education in Singapore\'s medical hub.'
        },
        {
            _id: 'college62',
            name: 'Singapore Media College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Diploma',
            courses: ['Digital Media', 'Broadcasting', 'Journalism'],
            tuitionFeesPerYear: 13500,
            minimumCGPA: 2.7,
            ranking: 348,
            type: 'College',
            description: 'Media education in Singapore\'s media industry.'
        },
        {
            _id: 'college63',
            name: 'Singapore Language College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Certificate',
            courses: ['English', 'Mandarin', 'Business Communication'],
            tuitionFeesPerYear: 11000,
            minimumCGPA: 2.5,
            ranking: 365,
            type: 'College',
            description: 'Language education in multilingual Singapore.'
        },
        {
            _id: 'college64',
            name: 'Singapore Culinary College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Diploma',
            courses: ['Culinary Arts', 'Baking & Pastry', 'Restaurant Management'],
            tuitionFeesPerYear: 12500,
            minimumCGPA: 2.6,
            ranking: 358,
            type: 'College',
            description: 'Culinary education in Asia\'s food paradise.'
        },
        {
            _id: 'college65',
            name: 'Singapore Aviation College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Certificate',
            courses: ['Aviation Management', 'Aircraft Maintenance', 'Airport Operations'],
            tuitionFeesPerYear: 17000,
            minimumCGPA: 2.8,
            ranking: 338,
            type: 'College',
            description: 'Aviation education in Changi Airport hub.'
        },
        {
            _id: 'college66',
            name: 'Singapore Finance College',
            location: 'Singapore',
            country: 'Singapore',
            degreeType: 'Diploma',
            courses: ['Banking', 'Investment', 'Financial Planning'],
            tuitionFeesPerYear: 15500,
            minimumCGPA: 2.9,
            ranking: 343,
            type: 'College',
            description: 'Finance education in Asia\'s banking center.'
        },

        // Ireland Colleges (11)
        {
            _id: 'college67',
            name: 'Dublin Business College',
            location: 'Dublin',
            country: 'Ireland',
            degreeType: 'Diploma',
            courses: ['Business Administration', 'Marketing', 'International Business'],
            tuitionFeesPerYear: 12000,
            minimumCGPA: 2.7,
            ranking: 380,
            type: 'College',
            description: 'Business education in Ireland\'s capital city.'
        },
        {
            _id: 'college68',
            name: 'Cork Technology College',
            location: 'Cork',
            country: 'Ireland',
            degreeType: 'Certificate',
            courses: ['Software Development', 'IT Support', 'Network Engineering'],
            tuitionFeesPerYear: 11000,
            minimumCGPA: 2.6,
            ranking: 385,
            type: 'College',
            description: 'Technology education in Ireland\'s tech hub.'
        },
        {
            _id: 'college69',
            name: 'Galway Arts College',
            location: 'Galway',
            country: 'Ireland',
            degreeType: 'Diploma',
            courses: ['Fine Arts', 'Creative Writing', 'Performing Arts'],
            tuitionFeesPerYear: 10000,
            minimumCGPA: 2.5,
            ranking: 390,
            type: 'College',
            description: 'Arts education in Ireland\'s cultural capital.'
        },
        {
            _id: 'college70',
            name: 'Limerick Engineering College',
            location: 'Limerick',
            country: 'Ireland',
            degreeType: 'Certificate',
            courses: ['Mechanical Engineering', 'Civil Engineering', 'Manufacturing'],
            tuitionFeesPerYear: 11500,
            minimumCGPA: 2.8,
            ranking: 375,
            type: 'College',
            description: 'Engineering education in Ireland\'s industrial city.'
        },
        {
            _id: 'college71',
            name: 'Waterford Hospitality College',
            location: 'Waterford',
            country: 'Ireland',
            degreeType: 'Diploma',
            courses: ['Hotel Management', 'Tourism', 'Culinary Arts'],
            tuitionFeesPerYear: 10500,
            minimumCGPA: 2.6,
            ranking: 388,
            type: 'College',
            description: 'Hospitality education in Ireland\'s oldest city.'
        },
        {
            _id: 'college72',
            name: 'Sligo Healthcare College',
            location: 'Sligo',
            country: 'Ireland',
            degreeType: 'Certificate',
            courses: ['Nursing', 'Healthcare Support', 'Medical Administration'],
            tuitionFeesPerYear: 9500,
            minimumCGPA: 2.5,
            ranking: 395,
            type: 'College',
            description: 'Healthcare education in northwest Ireland.'
        },
        {
            _id: 'college73',
            name: 'Kilkenny Design College',
            location: 'Kilkenny',
            country: 'Ireland',
            degreeType: 'Diploma',
            courses: ['Graphic Design', 'Interior Design', 'Fashion Design'],
            tuitionFeesPerYear: 9000,
            minimumCGPA: 2.4,
            ranking: 400,
            type: 'College',
            description: 'Design education in Ireland\'s medieval city.'
        },
        {
            _id: 'college74',
            name: 'Dundalk Agricultural College',
            location: 'Dundalk',
            country: 'Ireland',
            degreeType: 'Certificate',
            courses: ['Agricultural Science', 'Farm Management', 'Food Technology'],
            tuitionFeesPerYear: 8500,
            minimumCGPA: 2.4,
            ranking: 405,
            type: 'College',
            description: 'Agricultural education in Ireland\'s farming region.'
        },
        {
            _id: 'college75',
            name: 'Athlone Business College',
            location: 'Athlone',
            country: 'Ireland',
            degreeType: 'Diploma',
            courses: ['Accounting', 'Business Management', 'Human Resources'],
            tuitionFeesPerYear: 9800,
            minimumCGPA: 2.6,
            ranking: 392,
            type: 'College',
            description: 'Business education in Ireland\'s central town.'
        },
        {
            _id: 'college76',
            name: 'Tralee Tourism College',
            location: 'Tralee',
            country: 'Ireland',
            degreeType: 'Certificate',
            courses: ['Tourism Management', 'Event Planning', 'Hospitality'],
            tuitionFeesPerYear: 8800,
            minimumCGPA: 2.5,
            ranking: 398,
            type: 'College',
            description: 'Tourism education in Ireland\'s Kerry region.'
        },
        {
            _id: 'college77',
            name: 'Letterkenny Marine College',
            location: 'Letterkenny',
            country: 'Ireland',
            degreeType: 'Diploma',
            courses: ['Marine Studies', 'Fisheries Management', 'Aquaculture'],
            tuitionFeesPerYear: 9200,
            minimumCGPA: 2.5,
            ranking: 396,
            type: 'College',
            description: 'Marine education in Ireland\'s northwest coast.'
        }
    ];

    // Load universities for dropdowns
    async function loadUniversities() {
        try {
            const response = await fetch('/api/universities', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch universities from database');
            }
            
            const universities = await response.json();
            populateUniversityDropdowns(universities);
        } catch (error) {
            console.error('Error loading universities:', error);
            showNotification('Failed to load universities from database', 'error');
        }
    }

    // Filter institutions by country
    function filterInstitutionsByCountry(institutions, country) {
        if (!country) return institutions;
        return institutions.filter(inst => inst.country === country);
    }

    // Update dropdowns with country filter
    async function updateDropdownsWithFilter() {
        try {
            const response = await fetch('/api/universities', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch universities from database');
            }
            
            const allInstitutions = await response.json();
            const activeMainTab = document.querySelector('.country-tab.active');
            const activeComparisonTab = document.querySelector('.comparison-country-tab.active');
            
            const countryFilter = activeMainTab ? activeMainTab.dataset.country : '';
            const comparisonCountryFilter = activeComparisonTab ? activeComparisonTab.dataset.country : '';
            
            // Filter for main calculator
            const filteredInstitutions = filterInstitutionsByCountry(allInstitutions, countryFilter);
            populateUniversityDropdowns(filteredInstitutions);
            
            // Filter for comparison calculator
            const filteredComparisonInstitutions = filterInstitutionsByCountry(allInstitutions, comparisonCountryFilter);
            populateComparisonDropdowns(filteredComparisonInstitutions);
        } catch (error) {
            console.error('Error filtering institutions:', error);
        }
    }

    // Populate comparison dropdowns separately
    function populateComparisonDropdowns(institutions) {
        const selects = document.querySelectorAll('.uni-select');
        
        selects.forEach((select, index) => {
            // Clear existing options except the first one
            while (select.children.length > 1) {
                select.removeChild(select.lastChild);
            }
            
            // Get the other select element
            const otherSelect = selects[1 - index];
            const selectedValue = otherSelect ? otherSelect.value : '';
            
            institutions.forEach(inst => {
                // Skip if this university is already selected in the other dropdown
                if (inst._id === selectedValue) {
                    return;
                }
                
                const option = document.createElement('option');
                option.value = inst._id;
                option.textContent = `${inst.name} (${inst.type}) - ${inst.country}`;
                option.dataset.fees = inst.tuitionFeesPerYear;
                option.dataset.country = inst.country;
                option.dataset.type = inst.type;
                select.appendChild(option);
            });
        });
    }

    // Populate university dropdowns
    function populateUniversityDropdowns(institutions) {
        const selects = document.querySelectorAll('select[id$="Select"], .uni-select');
        
        selects.forEach(select => {
            // Clear existing options except the first one
            while (select.children.length > 1) {
                select.removeChild(select.lastChild);
            }
            
            institutions.forEach(inst => {
                const option = document.createElement('option');
                option.value = inst._id;
                option.textContent = `${inst.name} (${inst.type}) - ${inst.country}`;
                option.dataset.fees = inst.tuitionFeesPerYear;
                option.dataset.country = inst.country;
                option.dataset.type = inst.type;
                select.appendChild(option);
            });
        });
    }

    // Load university details
    loadUniversityBtn.addEventListener('click', function() {
        const select = document.getElementById('universitySelect');
        const selectedOption = select.options[select.selectedIndex];
        
        if (selectedOption.value) {
            document.getElementById('tuitionFee').value = selectedOption.dataset.fees || '';
            
            // Set default living costs based on country
            const country = selectedOption.dataset.country;
            const livingCosts = {
                'USA': 15000,
                'UK': 12000,
                'Canada': 10000,
                'Australia': 18000,
                'Germany': 8000,
                'Singapore': 10000,
                'Ireland': 9000
            };
            
            document.getElementById('livingCost').value = livingCosts[country] || 12000;
            
            // Find the institution and fill additional costs
            const allInstitutions = [...sampleUniversities, ...sampleColleges];
            const institution = allInstitutions.find(inst => inst._id === selectedOption.value);
            
            if (institution && institution.additionalCosts) {
                document.getElementById('visaCost').value = institution.additionalCosts.visaCost || '';
                document.getElementById('flightCost').value = institution.additionalCosts.flightCost || '';
                document.getElementById('healthInsurance').value = institution.additionalCosts.healthInsurance || '';
                document.getElementById('booksSupplies').value = institution.additionalCosts.booksSupplies || '';
            } else {
                // Set default additional costs based on country if not available
                const defaultCosts = {
                    'USA': { visaCost: 160, flightCost: 1200, healthInsurance: 2500, booksSupplies: 1200 },
                    'UK': { visaCost: 348, flightCost: 900, healthInsurance: 800, booksSupplies: 900 },
                    'Canada': { visaCost: 150, flightCost: 800, healthInsurance: 756, booksSupplies: 1000 },
                    'Australia': { visaCost: 650, flightCost: 1500, healthInsurance: 2000, booksSupplies: 800 },
                    'Germany': { visaCost: 75, flightCost: 1000, healthInsurance: 1200, booksSupplies: 600 },
                    'Singapore': { visaCost: 100, flightCost: 1100, healthInsurance: 1500, booksSupplies: 700 },
                    'Ireland': { visaCost: 100, flightCost: 1000, healthInsurance: 1000, booksSupplies: 800 }
                };
                
                const costs = defaultCosts[country] || { visaCost: 200, flightCost: 1000, healthInsurance: 1000, booksSupplies: 800 };
                document.getElementById('visaCost').value = costs.visaCost;
                document.getElementById('flightCost').value = costs.flightCost;
                document.getElementById('healthInsurance').value = costs.healthInsurance;
                document.getElementById('booksSupplies').value = costs.booksSupplies;
            }
            
            showNotification('University details loaded successfully!', 'success');
        } else {
            showNotification('Please select a university first', 'error');
        }
    });

    // Calculate single university cost
    calculateBtn.addEventListener('click', function() {
        const tuitionFee = parseFloat(document.getElementById('tuitionFee').value) || 0;
        const livingCost = parseFloat(document.getElementById('livingCost').value) || 0;
        const duration = parseInt(document.getElementById('degreeDuration').value) || 1;
        
        const visaCost = parseFloat(document.getElementById('visaCost').value) || 0;
        const flightCost = parseFloat(document.getElementById('flightCost').value) || 0;
        const healthInsurance = parseFloat(document.getElementById('healthInsurance').value) || 0;
        const booksSupplies = parseFloat(document.getElementById('booksSupplies').value) || 0;

        const totalTuition = tuitionFee * duration;
        const totalLiving = livingCost * duration;
        const totalHealthInsurance = healthInsurance * duration;
        const totalBooks = booksSupplies * duration;
        const totalAdditional = visaCost + flightCost + totalHealthInsurance + totalBooks;
        const grandTotal = totalTuition + totalLiving + totalAdditional;

        // Update results
        document.getElementById('totalTuition').textContent = formatCurrency(totalTuition);
        document.getElementById('totalLiving').textContent = formatCurrency(totalLiving);
        document.getElementById('totalAdditional').textContent = formatCurrency(totalAdditional);
        document.getElementById('grandTotal').textContent = formatCurrency(grandTotal);

        // Update chart
        updateCostChart(totalTuition, totalLiving, totalAdditional, grandTotal);

        // Show results
        document.getElementById('costResults').style.display = 'block';
        
        // Scroll to results
        document.getElementById('costResults').scrollIntoView({ behavior: 'smooth' });
    });

    // Update cost chart
    function updateCostChart(tuition, living, additional, total) {
        const tuitionPercent = (tuition / total * 100).toFixed(1);
        const livingPercent = (living / total * 100).toFixed(1);
        const additionalPercent = (additional / total * 100).toFixed(1);

        document.querySelector('.tuition-bar').style.width = tuitionPercent + '%';
        document.querySelector('.living-bar').style.width = livingPercent + '%';
        document.querySelector('.other-bar').style.width = additionalPercent + '%';

        document.querySelectorAll('.bar-percentage')[0].textContent = tuitionPercent + '%';
        document.querySelectorAll('.bar-percentage')[1].textContent = livingPercent + '%';
        document.querySelectorAll('.bar-percentage')[2].textContent = additionalPercent + '%';
    }

    // Compare universities
    compareBtn.addEventListener('click', function() {
        // Validate that universities are selected
        const uni1Select = document.getElementById('uni1Select');
        const uni2Select = document.getElementById('uni2Select');
        
        if (!uni1Select.value || !uni2Select.value) {
            showNotification('Please select both universities before comparing', 'error');
            return;
        }
        
        const uni1Tuition = parseFloat(document.getElementById('uni1Tuition').value) || 0;
        const uni1Living = parseFloat(document.getElementById('uni1Living').value) || 0;
        const uni1Duration = parseInt(document.getElementById('uni1Duration').value) || 1;
        
        const uni2Tuition = parseFloat(document.getElementById('uni2Tuition').value) || 0;
        const uni2Living = parseFloat(document.getElementById('uni2Living').value) || 0;
        const uni2Duration = parseInt(document.getElementById('uni2Duration').value) || 1;
        
        // Additional validation to ensure costs are not zero (indicating no university selected)
        if (uni1Tuition === 0 || uni2Tuition === 0) {
            showNotification('Please ensure both universities have valid tuition fees', 'error');
            return;
        }

        const total1 = (uni1Tuition + uni1Living) * uni1Duration;
        const total2 = (uni2Tuition + uni2Living) * uni2Duration;

        // Update comparison results
        document.querySelector('#uni1Result .total-cost').textContent = formatCurrency(total1);
        document.querySelector('#uni2Result .total-cost').textContent = formatCurrency(total2);

        const difference = Math.abs(total1 - total2);
        const cheaper = total1 < total2 ? 'University 1' : 'University 2';
        const annualDifference = difference / Math.min(uni1Duration, uni2Duration);

        document.getElementById('costDifference').textContent = formatCurrency(difference);
        document.getElementById('cheaperOption').textContent = `${cheaper} is cheaper`;
        document.getElementById('annualSavings').textContent = formatCurrency(annualDifference) + ' per year';

        // Show comparison results
        document.getElementById('comparisonResults').style.display = 'block';
        
        // Scroll to results
        document.getElementById('comparisonResults').scrollIntoView({ behavior: 'smooth' });
    });

    // Auto-fill university comparison when selected
    document.querySelectorAll('.uni-select').forEach(select => {
        select.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const prefix = this.id.replace('Select', '');
            
            if (selectedOption.value) {
                document.getElementById(prefix + 'Tuition').value = selectedOption.dataset.fees || '';
                
                // Set default living costs based on country
                const country = selectedOption.dataset.country;
                const livingCosts = {
                    'USA': 15000,
                    'UK': 12000,
                    'Canada': 10000,
                    'Australia': 18000,
                    'Germany': 8000,
                    'Singapore': 10000,
                    'Ireland': 9000
                };
                
                document.getElementById(prefix + 'Living').value = livingCosts[country] || 12000;
            }
        });
    });

    // Refresh comparison dropdowns when a university is selected to prevent duplicates
    document.querySelectorAll('.uni-select').forEach(select => {
        select.addEventListener('change', function() {
            // Only update the other dropdown to remove the selected university
            const otherSelect = this.id === 'uni1Select' ? 
                document.getElementById('uni2Select') : 
                document.getElementById('uni1Select');
            
            if (otherSelect && this.value) {
                // Remove the selected university from the other dropdown
                removeUniversityFromDropdown(otherSelect, this.value);
            } else if (otherSelect && !this.value) {
                // If selection was cleared, restore all universities to other dropdown
                restoreUniversitiesToDropdown(otherSelect);
            }
        });
    });

    // Helper function to remove a specific university from dropdown
    function removeUniversityFromDropdown(select, excludeId) {
        const optionToRemove = select.querySelector(`option[value="${excludeId}"]`);
        if (optionToRemove) {
            optionToRemove.remove();
        }
    }

    // Helper function to restore all universities to dropdown
    function restoreUniversitiesToDropdown(select) {
        // Get current country filter for comparison
        const activeComparisonTab = document.querySelector('.comparison-country-tab.active');
        const comparisonCountryFilter = activeComparisonTab ? activeComparisonTab.dataset.country : '';
        
        // Store current selection
        const currentValue = select.value;
        
        // Clear existing options except the first one
        while (select.children.length > 1) {
            select.removeChild(select.lastChild);
        }
        
        // Fetch universities and populate dropdown
        fetch('/api/universities', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then(response => {
            if (!response.ok) throw new Error('Failed to fetch universities');
            return response.json();
        }).then(institutions => {
            const filteredInstitutions = comparisonCountryFilter ? 
                institutions.filter(inst => inst.country === comparisonCountryFilter) : 
                institutions;
            
            filteredInstitutions.forEach(inst => {
                const option = document.createElement('option');
                option.value = inst._id;
                option.textContent = `${inst.name} (${inst.type}) - ${inst.country}`;
                option.dataset.fees = inst.tuitionFeesPerYear;
                option.dataset.country = inst.country;
                option.dataset.type = inst.type;
                select.appendChild(option);
            });
            
            // Restore previous selection if it still exists
            if (currentValue) {
                select.value = currentValue;
            }
        }).catch(error => {
            console.error('Error restoring dropdown:', error);
        });
    }

    // Format currency
    function formatCurrency(amount) {
        const currency = document.getElementById('currency')?.value || 'USD';
        const symbols = {
            'USD': '$',
            'EUR': '€',
            'GBP': '£',
            'AUD': 'A$',
            'CAD': 'C$'
        };
        
        return symbols[currency] + amount.toLocaleString('en-US', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
    }

    // Save calculation
    document.getElementById('saveCalculation').addEventListener('click', function() {
        const calculationData = {
            tuitionFee: document.getElementById('tuitionFee').value,
            livingCost: document.getElementById('livingCost').value,
            duration: document.getElementById('degreeDuration').value,
            visaCost: document.getElementById('visaCost').value,
            flightCost: document.getElementById('flightCost').value,
            healthInsurance: document.getElementById('healthInsurance').value,
            booksSupplies: document.getElementById('booksSupplies').value,
            totalTuition: document.getElementById('totalTuition').textContent,
            totalLiving: document.getElementById('totalLiving').textContent,
            grandTotal: document.getElementById('grandTotal').textContent
        };

        // Save to localStorage
        localStorage.setItem('lastCalculation', JSON.stringify(calculationData));
        showNotification('Calculation saved successfully!', 'success');
    });

    // Export results
    document.getElementById('exportResults').addEventListener('click', function() {
        const results = {
            university: document.getElementById('universitySelect').options[document.getElementById('universitySelect').selectedIndex].text,
            tuitionFee: document.getElementById('tuitionFee').value,
            livingCost: document.getElementById('livingCost').value,
            duration: document.getElementById('degreeDuration').value,
            totalTuition: document.getElementById('totalTuition').textContent,
            totalLiving: document.getElementById('totalLiving').textContent,
            grandTotal: document.getElementById('grandTotal').textContent,
            calculatedAt: new Date().toLocaleString()
        };

        const dataStr = JSON.stringify(results, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = 'cost-calculation.json';
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        showNotification('Results exported successfully!', 'success');
    });

    // Load saved calculation if exists
    function loadSavedCalculation() {
        const saved = localStorage.getItem('lastCalculation');
        if (saved) {
            const data = JSON.parse(saved);
            
            document.getElementById('tuitionFee').value = data.tuitionFee || '';
            document.getElementById('livingCost').value = data.livingCost || '';
            document.getElementById('degreeDuration').value = data.duration || '4';
            document.getElementById('visaCost').value = data.visaCost || '';
            document.getElementById('flightCost').value = data.flightCost || '';
            document.getElementById('healthInsurance').value = data.healthInsurance || '';
            document.getElementById('booksSupplies').value = data.booksSupplies || '';
        }
    }

    // Check for selected university from other pages
    function loadSelectedUniversity() {
        const selectedUniversityId = localStorage.getItem('selectedUniversity');
        if (selectedUniversityId) {
            const select = document.getElementById('universitySelect');
            
            // Find the option with the matching university ID
            let foundOption = null;
            for (let i = 0; i < select.options.length; i++) {
                if (select.options[i].value === selectedUniversityId) {
                    foundOption = select.options[i];
                    break;
                }
            }
            
            if (foundOption) {
                select.value = selectedUniversityId;
                const universityData = JSON.parse(foundOption.getAttribute('data-university'));
                if (universityData) {
                    populateUniversityDetails(universityData);
                    showNotification('University loaded successfully', 'success');
                }
            } else {
                console.warn('University not found in dropdown:', selectedUniversityId);
                showNotification('Selected university not found', 'error');
            }
            
            localStorage.removeItem('selectedUniversity');
        }
    }

    // Logout
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('rememberMe');
        showNotification('Logged out successfully', 'success');
        setTimeout(() => {
            window.location.href = 'signin.html';
        }, 1000);
    });

    // Country tab event listeners
    document.querySelectorAll('.country-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            document.querySelectorAll('.country-tab').forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            updateDropdownsWithFilter();
            // Clear current selection when filter changes
            document.getElementById('universitySelect').value = '';
            document.getElementById('tuitionFee').value = '';
            document.getElementById('livingCost').value = '';
        });
    });

    document.querySelectorAll('.comparison-country-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            document.querySelectorAll('.comparison-country-tab').forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            updateDropdownsWithFilter();
            // Clear current selections when filter changes
            document.querySelectorAll('.uni-select').forEach(select => {
                select.value = '';
            });
            document.querySelectorAll('.tuition-input, .living-input').forEach(input => {
                input.value = '';
            });
        });
    });

    // Initialize
    loadUniversities();
    loadSavedCalculation();
    
    // Load selected university after universities are loaded
    setTimeout(() => {
        loadSelectedUniversity();
    }, 1000);
});
