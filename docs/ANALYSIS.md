# PHÂN TÍCH YÊU CẦU DỰ ÁN - Personal Blog & Portfolio

## 1. Tổng quan dự án

Xây dựng RESTful API cho một website **Blog cá nhân & Portfolio** với các trang chính:
- **Blog (Dark Mode / Light Mode)**: Hiển thị danh sách bài viết, phân trang, blog nổi bật
- **Blog Detail**: Chi tiết bài viết với nội dung đầy đủ
- **Projects**: Danh sách các dự án cá nhân
- **Newsletter**: Đăng ký nhận bản tin qua email
- **About**: Trang giới thiệu bản thân

## 2. Phân tích từng trang

### 2.1. Trang Blog (Dark Mode / Light Mode)

**Các thành phần giao diện:**
- Header: Logo ("Your Name"), Navigation (Blog, Projects, About, Newsletter), Toggle Dark/Light Mode
- Banner: Tiêu đề lớn "THE BLOG"
- **Recent blog posts** (bài viết gần đây):
  - Hiển thị 4 bài viết nổi bật với layout đa dạng
  - Mỗi bài viết gồm: ảnh đại diện, ngày đăng, tên tác giả, tiêu đề, mô tả ngắn, danh sách tags
- **All blog posts** (tất cả bài viết):
  - Hiển thị dạng lưới 3 cột
  - Mỗi bài viết gồm: ảnh, ngày đăng, tên tác giả, tiêu đề, mô tả, tags
  - Có phân trang (1, 2, 3, ... 8, 9, 10)
- Footer: © 2023, Social links (Twitter, LinkedIn, Email, RSS feed, Add to Feedly)

**Dữ liệu cần thiết:**
- Bài viết (blog posts): id, title, summary, content, thumbnail, published_date, author, is_featured
- Tags: id, name
- Quan hệ bài viết - tags (nhiều-nhiều)
- Authors: id, name, avatar

### 2.2. Trang Blog Detail

**Các thành phần giao diện:**
- Header (giống trang Blog)
- Sidebar bên trái:
  - Recent blog posts (danh sách bài viết gần đây, hiển thị dạng compact)
- Nội dung chính bên phải:
  - Tiêu đề bài viết
  - Ảnh minh họa
  - Nội dung bài viết (rich text: headings, paragraphs, images, lists)
- Section "Stories and interviews": CTA đăng ký newsletter
- Footer

**Dữ liệu cần thiết:**
- Chi tiết bài viết: tất cả trường của blog post + nội dung đầy đủ (content)
- Danh sách bài viết liên quan / gần đây

### 2.3. Trang Projects

**Các thành phần giao diện:**
- Header
- Banner: Tiêu đề lớn "PROJECTS"
- **List Project**:
  - Layout hỗn hợp: 2 cột và 1 cột xen kẽ
  - Mỗi project gồm: ảnh đại diện, tiêu đề, mô tả, tags
- Footer

**Dữ liệu cần thiết:**
- Projects: id, title, description, thumbnail, demo_url, source_url, created_at
- Project tags (nhiều-nhiều)

### 2.4. Trang Newsletter

**Các thành phần giao diện:**
- Header
- Section đăng ký:
  - Label: "Newsletters"
  - Tiêu đề: "Stories and interviews"
  - Mô tả: "Subscribe to learn about new product features..."
  - Form: Input email + Button "Subscribe"
  - Note: "We care about your data in our privacy policy"
- **All blog posts**: Hiển thị 3 bài viết gần đây
- Footer

**Dữ liệu cần thiết:**
- Newsletter subscribers: id, email, subscribed_at, is_active

### 2.5. Trang About

**Các thành phần giao diện:**
- Header
- Tên lớn: "John Doe"
- Ảnh đại diện lớn
- **About Me**: Đoạn giới thiệu bản thân
- **Skills**: Danh sách kỹ năng
- **Experience**: Danh sách kinh nghiệm
- **Education**: Danh sách học vấn
- Footer

**Dữ liệu cần thiết:**
- Profile: id, full_name, avatar, bio
- Skills: id, description, profile_id
- Experiences: id, description, profile_id
- Educations: id, description, profile_id

## 3. Tổng hợp chức năng (Features)

| # | Chức năng | Mô tả |
|---|-----------|-------|
| F1 | Lấy danh sách blog posts | Phân trang, lọc theo tag, sắp xếp theo ngày |
| F2 | Lấy recent blog posts | Lấy bài viết gần đây (featured) |
| F3 | Lấy chi tiết blog post | Lấy 1 bài viết theo ID/slug |
| F4 | CRUD blog posts | Tạo, đọc, sửa, xóa bài viết |
| F5 | CRUD tags | Quản lý tags |
| F6 | Lấy danh sách projects | Hiển thị tất cả projects |
| F7 | CRUD projects | Tạo, đọc, sửa, xóa project |
| F8 | Đăng ký newsletter | Subscriber đăng ký email |
| F9 | Hủy đăng ký newsletter | Subscriber hủy đăng ký |
| F10 | Lấy thông tin About | Lấy profile, skills, experience, education |
| F11 | Cập nhật thông tin About | Sửa profile |
| F12 | Quản lý authors | CRUD tác giả |

## 4. Đối tượng dữ liệu (Entities)

1. **authors** - Tác giả bài viết
2. **blog_posts** - Bài viết blog
3. **tags** - Thẻ phân loại
4. **blog_post_tags** - Quan hệ n-n giữa blog_posts và tags
5. **projects** - Dự án portfolio
6. **project_tags** - Quan hệ n-n giữa projects và tags
7. **newsletter_subscribers** - Người đăng ký bản tin
8. **profiles** - Thông tin cá nhân (About page)
9. **skills** - Kỹ năng
10. **experiences** - Kinh nghiệm
11. **educations** - Học vấn
