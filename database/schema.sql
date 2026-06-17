-- DATABASE: personal_blog_portfolio
-- Tạo bởi: C03 Project
-- Mô tả: Schema cho website Blog cá nhân & Portfolio
-- MySQL 8.0+

CREATE DATABASE IF NOT EXISTS personal_blog_portfolio
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE personal_blog_portfolio;

-- 1. Bảng authors - Tác giả bài viết
CREATE TABLE IF NOT EXISTS authors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(500) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Bảng tags - Thẻ phân loại
CREATE TABLE IF NOT EXISTS tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_tags_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Bảng blog_posts - Bài viết blog
CREATE TABLE IF NOT EXISTS blog_posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    summary TEXT DEFAULT NULL,
    content LONGTEXT DEFAULT NULL,
    thumbnail_url VARCHAR(500) DEFAULT NULL,
    is_featured TINYINT(1) DEFAULT 0,
    is_published TINYINT(1) DEFAULT 0,
    author_id INT NOT NULL,
    published_at TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_blog_posts_slug (slug),
    INDEX idx_blog_posts_published (is_published),
    INDEX idx_blog_posts_featured (is_featured),
    INDEX idx_blog_posts_published_at (published_at),
    CONSTRAINT fk_blog_posts_author
        FOREIGN KEY (author_id) REFERENCES authors(id)
        ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Bảng blog_post_tags - Quan hệ N:N bài viết & tag
CREATE TABLE IF NOT EXISTS blog_post_tags (
    blog_post_id INT NOT NULL,
    tag_id INT NOT NULL,
    PRIMARY KEY (blog_post_id, tag_id),
    CONSTRAINT fk_bpt_blog_post
        FOREIGN KEY (blog_post_id) REFERENCES blog_posts(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_bpt_tag
        FOREIGN KEY (tag_id) REFERENCES tags(id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Bảng projects - Dự án portfolio
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT DEFAULT NULL,
    thumbnail_url VARCHAR(500) DEFAULT NULL,
    demo_url VARCHAR(500) DEFAULT NULL,
    source_url VARCHAR(500) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Bảng project_tags - Quan hệ N:N dự án & tag
CREATE TABLE IF NOT EXISTS project_tags (
    project_id INT NOT NULL,
    tag_id INT NOT NULL,
    PRIMARY KEY (project_id, tag_id),
    CONSTRAINT fk_pt_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_pt_tag
        FOREIGN KEY (tag_id) REFERENCES tags(id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Bảng newsletter_subscribers - Đăng ký bản tin
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    is_active TINYINT(1) DEFAULT 1,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at TIMESTAMP NULL DEFAULT NULL,
    UNIQUE KEY uk_newsletter_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Bảng profiles - Thông tin cá nhân (About page)
CREATE TABLE IF NOT EXISTS profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(500) DEFAULT NULL,
    bio TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Bảng skills - Kỹ năng
CREATE TABLE IF NOT EXISTS skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    profile_id INT NOT NULL,
    description VARCHAR(500) NOT NULL,
    sort_order INT DEFAULT 0,
    CONSTRAINT fk_skills_profile
        FOREIGN KEY (profile_id) REFERENCES profiles(id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Bảng experiences - Kinh nghiệm
CREATE TABLE IF NOT EXISTS experiences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    profile_id INT NOT NULL,
    description VARCHAR(500) NOT NULL,
    sort_order INT DEFAULT 0,
    CONSTRAINT fk_experiences_profile
        FOREIGN KEY (profile_id) REFERENCES profiles(id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Bảng educations - Học vấn
CREATE TABLE IF NOT EXISTS educations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    profile_id INT NOT NULL,
    description VARCHAR(500) NOT NULL,
    sort_order INT DEFAULT 0,
    CONSTRAINT fk_educations_profile
        FOREIGN KEY (profile_id) REFERENCES profiles(id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- DỮ LIỆU MẪU (SEED DATA)

-- Authors
INSERT INTO authors (name, avatar_url) VALUES
('Olivia Rhye', 'https://randomuser.me/api/portraits/women/1.jpg'),
('Phoenix Baker', 'https://randomuser.me/api/portraits/men/1.jpg'),
('Lana Steiner', 'https://randomuser.me/api/portraits/women/2.jpg'),
('Alec Whitten', 'https://randomuser.me/api/portraits/men/2.jpg'),
('Demi Wilkinson', 'https://randomuser.me/api/portraits/women/3.jpg'),
('Candice Wu', 'https://randomuser.me/api/portraits/women/4.jpg'),
('Natali Craig', 'https://randomuser.me/api/portraits/women/5.jpg'),
('Drew Cano', 'https://randomuser.me/api/portraits/men/3.jpg'),
('Orlando Diggs', 'https://randomuser.me/api/portraits/men/4.jpg');

-- Tags
INSERT INTO tags (name) VALUES
('Design'), ('Research'), ('Presentation'), ('Interface'),
('Leadership'), ('Management'), ('Product'), ('Frameworks'),
('Software Development'), ('Tools'), ('SaaS'),
('Podcasts'), ('Customer Success'), ('Branding'), ('Identity'),
('Collaboration');

-- Blog Posts (Featured - Recent blog posts)
INSERT INTO blog_posts (title, slug, summary, content, thumbnail_url, is_featured, is_published, author_id, published_at) VALUES
('UX review presentations', 'ux-review-presentations',
 'How do you create compelling presentations that wow your colleagues and impress your managers?',
 '<p>How do you create compelling presentations that wow your colleagues and impress your managers? This article covers the best practices for creating UX review presentations that are both informative and visually appealing.</p><h2>Start with the Problem</h2><p>Every great presentation starts with a clear problem statement. Your audience needs to understand why this UX review matters and what issues you are addressing.</p>',
 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800', 1, 1, 1, '2023-01-01 00:00:00'),

('Migrating to Linear 101', 'migrating-to-linear-101',
 'Linear helps streamline software projects, sprints, tasks, and bug tracking. Here''s how to get...',
 '<p>Linear helps streamline software projects, sprints, tasks, and bug tracking. Here is how to get started with migrating your team to Linear for better project management.</p>',
 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800', 1, 1, 2, '2023-01-01 00:00:00'),

('Building your API Stack', 'building-your-api-stack',
 'The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing...',
 '<p>The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing APIs. In this article, we explore the best tools and practices for building a robust API stack.</p>',
 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800', 1, 1, 3, '2023-01-01 00:00:00'),

('Grid system for better Design User Interface', 'grid-system-for-better-design-ui',
 'A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points.',
 '<p>A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.</p><h2>Common Grid Structures in Websites and Interfaces</h2><p>A grid is made up of rows, columns, gutters, and margins that provide a structure for the layout of elements on a page.</p><h3>Breaking Down the Grid</h3><p>Columns: Columns take up most of the real estate in a grid. They are the building blocks of a grid system.</p><h3>Choosing and Setting Up Your Grid</h3><p>How you use a grid is fundamental to creating well thought-out layouts and experiences for your users.</p>',
 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800', 1, 1, 1, '2023-01-01 00:00:00');

-- Blog Posts (All blog posts)
INSERT INTO blog_posts (title, slug, summary, content, thumbnail_url, is_featured, is_published, author_id, published_at) VALUES
('Bill Walsh leadership lessons', 'bill-walsh-leadership-lessons',
 'Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?',
 '<p>Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty? Bill Walsh leadership lessons provide invaluable insights into team management and organizational excellence.</p>',
 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800', 0, 1, 4, '2023-01-01 00:00:00'),

('PM mental models', 'pm-mental-models',
 'Mental models are simple expressions of complex processes or relationships.',
 '<p>Mental models are simple expressions of complex processes or relationships. They help product managers make better decisions by providing frameworks for thinking about problems.</p>',
 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800', 0, 1, 5, '2023-01-01 00:00:00'),

('What is Wireframing?', 'what-is-wireframing',
 'Introduction to Wireframing and its Principles. Learn from the best in the industry.',
 '<p>Introduction to Wireframing and its Principles. Learn from the best in the industry. Wireframing is a crucial step in the design process that helps designers plan the structure and layout of a website or application.</p>',
 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800', 0, 1, 6, '2023-01-01 00:00:00'),

('How collaboration makes us better designers', 'how-collaboration-makes-us-better-designers',
 'Collaboration can make our teams stronger, and our individual designs better.',
 '<p>Collaboration can make our teams stronger, and our individual designs better. When designers work together, they bring diverse perspectives and skills that enhance the overall quality of their work.</p>',
 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800', 0, 1, 7, '2023-01-01 00:00:00'),

('Our top 10 Javascript frameworks to use', 'our-top-10-javascript-frameworks',
 'JavaScript frameworks make development easy with extensive features and functionalities.',
 '<p>JavaScript frameworks make development easy with extensive features and functionalities. In this article, we explore the top 10 JavaScript frameworks that every developer should consider.</p>',
 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800', 0, 1, 8, '2023-01-01 00:00:00'),

('Podcast: Creating a better CX Community', 'podcast-creating-better-cx-community',
 'Starting a community doesn''t need to be complicated, but how do you get started?',
 '<p>Starting a community doesn''t need to be complicated, but how do you get started? In this podcast episode, we discuss strategies for building and nurturing a customer experience community.</p>',
 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800', 0, 1, 9, '2023-01-01 00:00:00');

-- Blog Post Tags (Featured posts)
INSERT INTO blog_post_tags (blog_post_id, tag_id) VALUES
(1, 1), (1, 2), (1, 3),   -- UX review: Design, Research, Presentation
(2, 1), (2, 2),            -- Migrating to Linear: Design, Research
(3, 1), (3, 2),            -- Building API: Design, Research
(4, 1), (4, 4),            -- Grid system: Design, Interface
-- All blog posts
(5, 5), (5, 6), (5, 3),   -- Bill Walsh: Leadership, Management, Presentation
(6, 7), (6, 2), (6, 8),   -- PM mental: Product, Research, Frameworks
(7, 1), (7, 2), (7, 3),   -- Wireframing: Design, Research, Presentation
(8, 1), (8, 2), (8, 3),   -- Collaboration: Design, Research, Presentation
(9, 9), (9, 10), (9, 11), -- JS frameworks: Software Dev, Tools, SaaS
(10, 12), (10, 13), (10, 3); -- Podcast: Podcasts, Customer Success, Presentation

-- Projects
INSERT INTO projects (title, description, thumbnail_url, demo_url, source_url) VALUES
('User Experience Design Dashboard Hotel Management',
 'In the context of user experience (UX) design, a hotel management dashboard should be designed with the needs and goals of the hotel staff in mind. This means creating a clear and intuitive interface that allows staff to easily access and use the various tools and features of the dashboard.',
 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
 'https://example.com/demo1', 'https://github.com/example/project1'),

('Bring of User Experience Design to Policy Making, How to Impact Society',
 'User experience (UX) design is a discipline that focuses on creating products and services that are easy to use, efficient, and enjoyable for users. In the context of policy making, UX design can be used to create policies that are effective.',
 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
 'https://example.com/demo2', 'https://github.com/example/project2'),

('UX review presentations - Bringing Design Process to Teams, How to Solve User Problems with Data & Inclusive Collaboration Designons',
 'There are many different design processes that can be followed when creating a hotel management dashboard. Here are some tips for bringing a design process to teams and using data and inclusive collaboration to solve user problems.',
 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800',
 'https://example.com/demo3', 'https://github.com/example/project3'),

('Icon Package of Slin Icon',
 'An icon package is a collection of icons that can be used in various design projects, such as website design, app development, and graphic design.',
 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800',
 'https://example.com/demo4', 'https://github.com/example/project4'),

('UX review presentations',
 'How do you create compelling presentations that wow your colleagues and impress your managers?',
 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
 'https://example.com/demo5', 'https://github.com/example/project5');

-- Project Tags
INSERT INTO project_tags (project_id, tag_id) VALUES
(1, 1), (1, 2), (1, 3),    -- Project 1: Design, Research, Presentation
(2, 2), (2, 3),              -- Project 2: Research, Presentation
(3, 1), (3, 2), (3, 3), (3, 16), -- Project 3: Design, Research, Presentation, Collaboration
(4, 1), (4, 14), (4, 15),   -- Project 4: Design, Branding, Identity
(5, 1), (5, 2), (5, 3);     -- Project 5: Design, Research, Presentation

-- Newsletter Subscribers (sample)
INSERT INTO newsletter_subscribers (email) VALUES
('user1@example.com'),
('user2@example.com'),
('user3@example.com');

-- Profile (About page)
INSERT INTO profiles (full_name, avatar_url, bio) VALUES
('John Doe',
 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800',
 'As a passionate and experienced UI designer, I am dedicated to creating intuitive and engaging user experiences that meet the needs of my clients and their users. I have a strong understanding of design principles and a proficiency in design tools, and I am comfortable working with cross-functional teams to bring projects to fruition. I am confident in my ability to create designs that are both visually appealing and functional, and I am always looking for new challenges and opportunities to grow as a designer.');

-- Skills
INSERT INTO skills (profile_id, description, sort_order) VALUES
(1, 'Extensive experience in UI design, with a strong portfolio of completed projects', 1),
(1, 'Proficiency in design tools such as Adobe Creative Suite and Sketch', 2),
(1, 'Excellent visual design skills, with a strong understanding of layout, color theory, and typography', 3),
(1, 'Ability to create wireframes and prototypes to communicate design concepts', 4),
(1, 'Strong communication and collaboration skills, with the ability to work effectively with cross-functional teams', 5),
(1, 'Experience conducting user research and gathering insights to inform design decisions', 6),
(1, 'Proficiency in HTML, CSS, and JavaScript', 7);

-- Experiences
INSERT INTO experiences (profile_id, description, sort_order) VALUES
(1, '5 years of experience as a UI designer, working on a variety of projects for clients in the tech and retail industries', 1),
(1, 'Led the design of a successful e-commerce website, resulting in a 25% increase in online sales', 2),
(1, 'Created wireframes and prototypes for a mobile banking app, leading to a 20% increase in app usage', 3),
(1, 'Conducted user research and usability testing to inform the redesign of a healthcare provider''s website, resulting in a 15% increase in website traffic', 4);

-- Educations
INSERT INTO educations (profile_id, description, sort_order) VALUES
(1, 'Bachelor''s degree in Graphic Design', 1),
(1, 'Certified User Experience Designer (CUED)', 2);
