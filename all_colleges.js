const sampleColleges = [
        // USA Colleges (10+)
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
            description: 'A comprehensive community college offering technical and professional programs.'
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

        // Canada Colleges (10+)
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

        // UK Colleges (10+)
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

        // Australia Colleges (10+)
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

        // Germany Colleges (10+)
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

        // Singapore Colleges (10+)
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

        // Ireland Colleges (10+)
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

    // Sample university data with realistic values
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
            description: 'World-renowned institute of technology and research.'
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
            description: 'Leading Canadian university with comprehensive programs.'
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
            description: 'Historic and prestigious university with global reputation.'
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
            description: 'Top Australian university with diverse academic offerings.'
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
            description: 'Leading German technical university with strong research focus.'
        }
    ];

    // Load universities and colleges
    async function loadUniversities(filters = {}) {
        try {
            const container = document.getElementById('universitiesList');
            container.innerHTML = `
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Loading educational institutions...</p>
                </div>
            `;

            // Load from API
            const queryString = new URLSearchParams(filters).toString();
            const response = await fetch(`/api/universities?${queryString}`);
            
            let allInstitutions;
            if (response.ok) {
                const result = await response.json();
                allInstitutions = result.data;
            } else {
                // Fallback to static data if API fails
                console.warn('API failed, using static data');
                allInstitutions = [...sampleUniversities, ...sampleColleges];
            }
            
            // Apply filters
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                allInstitutions = allInstitutions.filter(inst => 
                    inst.name.toLowerCase().includes(searchTerm) ||
                    inst.location.toLowerCase().includes(searchTerm) ||
                    inst.courses.some(course => course.toLowerCase().includes(searchTerm))
                );
            }
            
            if (filters.country) {
                allInstitutions = allInstitutions.filter(inst => inst.country === filters.country);
            }
            
            if (filters.degreeType) {
                allInstitutions = allInstitutions.filter(inst => inst.degreeType === filters.degreeType);
            }
            
            if (filters.minCGPA) {
                allInstitutions = allInstitutions.filter(inst => inst.minimumCGPA <= parseFloat(filters.minCGPA));
            }

            // Apply sorting
            if (filters.sortBy) {
                switch(filters.sortBy) {
                    case 'ranking':
                        allInstitutions.sort((a, b) => (a.ranking || 999) - (b.ranking || 999));
                        break;
                    case 'fees':
                        allInstitutions.sort((a, b) => a.tuitionFeesPerYear - b.tuitionFeesPerYear);
                        break;
                    case 'fees-desc':
                        allInstitutions.sort((a, b) => b.tuitionFeesPerYear - a.tuitionFeesPerYear);
                        break;
                    case 'name':
                        allInstitutions.sort((a, b) => a.name.localeCompare(b.name));
                        break;
                }
            }

            displayInstitutions(allInstitutions);
        } catch (error) {
            console.error('Error loading institutions:', error);
            document.getElementById('universitiesList').innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Failed to load educational institutions. Please try again.</p>
                </div>
            `;
        }
    }

    // Display universities and colleges
    function displayInstitutions(institutions) {
        const container = document.getElementById('universitiesList');
        const resultsCount = document.getElementById('resultsCount');
        
        const universityCount = institutions.filter(inst => inst.type === 'University').length;
        const collegeCount = institutions.filter(inst => inst.type === 'College').length;
        
        resultsCount.textContent = `${institutions.length} institutions found (${universityCount} universities, ${collegeCount} colleges)`;
        
        if (institutions.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <p>No educational institutions found matching your criteria.</p>
                    <button class="btn-primary" onclick="clearAllFilters()">
                        <i class="fas fa-redo"></i> Reset Search
                    </button>
                </div>
            `;
            return;
        }

        container.innerHTML = institutions.map(inst => `
            <div class="university-card ${inst.type.toLowerCase()}">
                <div class="university-header">
                    <h3>${inst.name}</h3>
                    <span class="university-ranking">#${inst.ranking || 'N/A'}</span>
                </div>
                <div class="institution-type-badge">
                    <span class="institution-type ${inst.type.toLowerCase()}">${inst.type}</span>
                </div>
                <div class="university-details">
                    <div class="detail-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${inst.location}, ${inst.country}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-graduation-cap"></i>
                        <span>${inst.degreeType}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-laptop-code"></i>
                        <span>${inst.courses.join(', ')}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-dollar-sign"></i>
                        <span>$${inst.tuitionFeesPerYear.toLocaleString()}/year</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-chart-line"></i>
                        <span>Min CGPA: ${inst.minimumCGPA}</span>
                    </div>
                </div>
                <div class="university-actions">
                    <button class="btn-primary btn-sm" onclick="viewInstitutionDetails('${inst._id}')">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    <button class="btn-secondary btn-sm" onclick="calculateCost('${inst._id}')">
                        <i class="fas fa-calculator"></i> Calculate Cost
                    </button>
                </div>
            </div>
        `).join('');
    }

    // View institution details
    window.viewInstitutionDetails = async function(institutionId) {
        try {
            // Find institution in sample data (in real app, this would come from API)
            const allInstitutions = [...sampleUniversities, ...sampleColleges];