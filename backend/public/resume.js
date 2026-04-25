document.addEventListener('DOMContentLoaded', function() {
    const notification = document.getElementById('notification');
    const logoutBtn = document.getElementById('logoutBtn');
    const saveBtn = document.getElementById('saveResume');
    const downloadBtn = document.getElementById('downloadPDF');
    const togglePreviewBtn = document.getElementById('togglePreview');

    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'signin.html';
        return;
    }

    // Tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Remove active class from all tabs and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });

    // Show notification
    function showNotification(message, type) {
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'block';

        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }

    // Add skill to skills list
    window.addSkill = function(skill) {
        const skillsTextarea = document.getElementById('skillsList');
        const currentSkills = skillsTextarea.value.split(',').map(s => s.trim()).filter(s => s);
        
        if (!currentSkills.includes(skill)) {
            currentSkills.push(skill);
            skillsTextarea.value = currentSkills.join(', ');
            updatePreview();
        }
    };

    // Add education item
    document.getElementById('addEducation').addEventListener('click', function() {
        const educationList = document.getElementById('educationList');
        const newEducation = document.createElement('div');
        newEducation.className = 'education-item';
        newEducation.innerHTML = `
            <div class="form-grid">
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" class="edu-degree" placeholder="B.Tech Computer Science">
                </div>
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" class="edu-institution" placeholder="University Name">
                </div>
                <div class="form-group">
                    <label>Year</label>
                    <input type="text" class="edu-year" placeholder="2020-2024">
                </div>
                <div class="form-group">
                    <label>CGPA/Percentage</label>
                    <input type="text" class="edu-cgpa" placeholder="8.5 CGPA">
                </div>
            </div>
            <button class="btn-remove" onclick="removeItem(this)">
                <i class="fas fa-times"></i> Remove
            </button>
        `;
        educationList.appendChild(newEducation);
        
        // Add event listeners to new inputs
        newEducation.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', updatePreview);
        });
    });

    // Add project item
    document.getElementById('addProject').addEventListener('click', function() {
        const projectsList = document.getElementById('projectsList');
        const newProject = document.createElement('div');
        newProject.className = 'project-item';
        newProject.innerHTML = `
            <div class="form-grid">
                <div class="form-group">
                    <label>Project Name</label>
                    <input type="text" class="project-name" placeholder="Project Name">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea class="project-description" rows="3" placeholder="Project description"></textarea>
                </div>
                <div class="form-group">
                    <label>Technologies Used</label>
                    <input type="text" class="project-tech" placeholder="Technologies">
                </div>
            </div>
            <button class="btn-remove" onclick="removeItem(this)">
                <i class="fas fa-times"></i> Remove
            </button>
        `;
        projectsList.appendChild(newProject);
        
        // Add event listeners to new inputs
        newProject.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', updatePreview);
        });
    });

    // Add experience item
    document.getElementById('addExperience').addEventListener('click', function() {
        const experienceList = document.getElementById('experienceList');
        const newExperience = document.createElement('div');
        newExperience.className = 'experience-item';
        newExperience.innerHTML = `
            <div class="form-grid">
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" class="exp-company" placeholder="Company Name">
                </div>
                <div class="form-group">
                    <label>Position</label>
                    <input type="text" class="exp-position" placeholder="Position">
                </div>
                <div class="form-group">
                    <label>Duration</label>
                    <input type="text" class="exp-duration" placeholder="Duration">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea class="exp-description" rows="3" placeholder="Job description"></textarea>
                </div>
            </div>
            <button class="btn-remove" onclick="removeItem(this)">
                <i class="fas fa-times"></i> Remove
            </button>
        `;
        experienceList.appendChild(newExperience);
        
        // Add event listeners to new inputs
        newExperience.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', updatePreview);
        });
    });

    // Remove item
    window.removeItem = function(button) {
        button.parentElement.remove();
        updatePreview();
    };

    // Update preview
    function updatePreview() {
        const preview = document.getElementById('resumePreview');
        
        // Collect form data
        const personalDetails = {
            name: document.getElementById('resumeName').value || 'Your Name',
            email: document.getElementById('resumeEmail').value || 'email@example.com',
            phone: document.getElementById('resumePhone').value || '+1 234 567 8900',
            address: document.getElementById('resumeAddress').value || 'City, Country',
            linkedin: document.getElementById('resumeLinkedin').value || '',
            github: document.getElementById('resumeGithub').value || ''
        };

        const education = [];
        document.querySelectorAll('.education-item').forEach(item => {
            education.push({
                degree: item.querySelector('.edu-degree').value,
                institution: item.querySelector('.edu-institution').value,
                year: item.querySelector('.edu-year').value,
                cgpa: item.querySelector('.edu-cgpa').value
            });
        });

        const skills = document.getElementById('skillsList').value.split(',').map(s => s.trim()).filter(s => s);

        const projects = [];
        document.querySelectorAll('.project-item').forEach(item => {
            projects.push({
                name: item.querySelector('.project-name').value,
                description: item.querySelector('.project-description').value,
                technologies: item.querySelector('.project-tech').value
            });
        });

        const experience = [];
        document.querySelectorAll('.experience-item').forEach(item => {
            experience.push({
                company: item.querySelector('.exp-company').value,
                position: item.querySelector('.exp-position').value,
                duration: item.querySelector('.exp-duration').value,
                description: item.querySelector('.exp-description').value
            });
        });

        // Generate preview HTML
        preview.innerHTML = `
            <div class="resume-document">
                <header class="resume-header">
                    <h1>${personalDetails.name}</h1>
                    <div class="contact-info">
                        <p>${personalDetails.email} | ${personalDetails.phone}</p>
                        <p>${personalDetails.address}</p>
                        ${personalDetails.linkedin ? `<p>LinkedIn: ${personalDetails.linkedin}</p>` : ''}
                        ${personalDetails.github ? `<p>GitHub: ${personalDetails.github}</p>` : ''}
                    </div>
                </header>

                ${education.length > 0 ? `
                <section class="resume-section">
                    <h2>Education</h2>
                    ${education.map(edu => `
                        <div class="resume-item">
                            <h3>${edu.degree}</h3>
                            <p>${edu.institution} | ${edu.year} | ${edu.cgpa}</p>
                        </div>
                    `).join('')}
                </section>
                ` : ''}

                ${skills.length > 0 ? `
                <section class="resume-section">
                    <h2>Skills</h2>
                    <div class="skills-list">
                        ${skills.map(skill => `<span class="skill">${skill}</span>`).join('')}
                    </div>
                </section>
                ` : ''}

                ${projects.length > 0 ? `
                <section class="resume-section">
                    <h2>Projects</h2>
                    ${projects.map(project => `
                        <div class="resume-item">
                            <h3>${project.name}</h3>
                            <p>${project.description}</p>
                            <p><strong>Technologies:</strong> ${project.technologies}</p>
                        </div>
                    `).join('')}
                </section>
                ` : ''}

                ${experience.length > 0 ? `
                <section class="resume-section">
                    <h2>Experience</h2>
                    ${experience.map(exp => `
                        <div class="resume-item">
                            <h3>${exp.position} - ${exp.company}</h3>
                            <p>${exp.duration}</p>
                            <p>${exp.description}</p>
                        </div>
                    `).join('')}
                </section>
                ` : ''}
            </div>
        `;
    }

    // Save resume
    saveBtn.addEventListener('click', async function() {
        try {
            const resumeData = collectResumeData();
            
            showNotification('Saving resume...', 'info');

            const response = await fetch('/api/resumes/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(resumeData)
            });

            if (response.ok) {
                showNotification('Resume saved successfully!', 'success');
            } else {
                throw new Error('Failed to save resume');
            }
        } catch (error) {
            console.error('Error saving resume:', error);
            showNotification('Failed to save resume. Please try again.', 'error');
        }
    });

    // Collect resume data
    function collectResumeData() {
        return {
            personalDetails: {
                name: document.getElementById('resumeName').value,
                email: document.getElementById('resumeEmail').value,
                phone: document.getElementById('resumePhone').value,
                address: document.getElementById('resumeAddress').value,
                linkedin: document.getElementById('resumeLinkedin').value,
                github: document.getElementById('resumeGithub').value
            },
            education: Array.from(document.querySelectorAll('.education-item')).map(item => ({
                degree: item.querySelector('.edu-degree').value,
                institution: item.querySelector('.edu-institution').value,
                year: item.querySelector('.edu-year').value,
                cgpa: item.querySelector('.edu-cgpa').value
            })),
            skills: document.getElementById('skillsList').value.split(',').map(s => s.trim()).filter(s => s),
            projects: Array.from(document.querySelectorAll('.project-item')).map(item => ({
                name: item.querySelector('.project-name').value,
                description: item.querySelector('.project-description').value,
                technologies: item.querySelector('.project-tech').value
            })),
            experience: Array.from(document.querySelectorAll('.experience-item')).map(item => ({
                company: item.querySelector('.exp-company').value,
                position: item.querySelector('.exp-position').value,
                duration: item.querySelector('.exp-duration').value,
                description: item.querySelector('.exp-description').value
            })),
            resumeContent: document.getElementById('resumePreview').innerHTML
        };
    }

    // Download PDF (simplified version - in production would use a library like jsPDF)
    downloadBtn.addEventListener('click', function() {
        showNotification('PDF download feature coming soon! For now, you can print or save the page as PDF.', 'info');
        
        // Alternative: open print dialog
        window.print();
    });

    // Toggle preview view
    togglePreviewBtn.addEventListener('click', function() {
        const preview = document.getElementById('resumePreview');
        preview.classList.toggle('compact-view');
    });

    // Load existing resume
    async function loadExistingResume() {
        try {
            const response = await fetch('/api/resumes/my', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const resume = await response.json();
                populateForm(resume);
            }
        } catch (error) {
            console.error('Error loading resume:', error);
        }
    }

    // Populate form with existing data
    function populateForm(resume) {
        if (resume.personalDetails) {
            document.getElementById('resumeName').value = resume.personalDetails.name || '';
            document.getElementById('resumeEmail').value = resume.personalDetails.email || '';
            document.getElementById('resumePhone').value = resume.personalDetails.phone || '';
            document.getElementById('resumeAddress').value = resume.personalDetails.address || '';
            document.getElementById('resumeLinkedin').value = resume.personalDetails.linkedin || '';
            document.getElementById('resumeGithub').value = resume.personalDetails.github || '';
        }

        if (resume.skills && resume.skills.length > 0) {
            document.getElementById('skillsList').value = resume.skills.join(', ');
        }

        updatePreview();
    }

    // Add event listeners to all form inputs
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', updatePreview);
    });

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

    // Initialize
    loadExistingResume();
    updatePreview();
});
