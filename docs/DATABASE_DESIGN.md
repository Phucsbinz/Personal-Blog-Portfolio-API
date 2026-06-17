# THIẾT KẾ CƠ SỞ DỮ LIỆU - Personal Blog & Portfolio

## 1. Sơ đồ quan hệ (ERD)

```
┌─────────────┐       ┌────────────────┐       ┌──────────┐
│   authors   │ 1───N │   blog_posts   │ N───N │   tags   │
└─────────────┘       └────────────────┘       └──────────┘
                            │                       │
                            │                       │
                       blog_post_tags           project_tags
                                                    │
                                                    │
                      ┌────────────────┐       ┌──────────┐
                      │    profiles    │       │ projects │
                      └────────────────┘       └──────────┘
                        │     │     │
                        │     │     │
                   ┌────┘     │     └────┐
                   │          │          │
              ┌────────┐ ┌────────────┐ ┌────────────┐
              │ skills │ │experiences │ │educations  │
              └────────┘ └────────────┘ └────────────┘

              ┌──────────────────────┐
              │newsletter_subscribers│
              └──────────────────────┘
```

## 2. Chi tiết các bảng

### 2.1. Bảng `authors` - Tác giả

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã tác giả |
| name | VARCHAR(100) | NOT NULL | Tên tác giả |
| avatar_url | VARCHAR(500) | NULL | URL ảnh đại diện |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE | Ngày cập nhật |

### 2.2. Bảng `blog_posts` - Bài viết

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã bài viết |
| title | VARCHAR(255) | NOT NULL | Tiêu đề |
| slug | VARCHAR(255) | UNIQUE, NOT NULL | Đường dẫn thân thiện |
| summary | TEXT | NULL | Tóm tắt bài viết |
| content | LONGTEXT | NULL | Nội dung đầy đủ |
| thumbnail_url | VARCHAR(500) | NULL | URL ảnh đại diện |
| is_featured | TINYINT(1) | DEFAULT 0 | Bài viết nổi bật |
| is_published | TINYINT(1) | DEFAULT 0 | Trạng thái xuất bản |
| author_id | INT | FK → authors(id) | Mã tác giả |
| published_at | TIMESTAMP | NULL | Ngày xuất bản |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE | Ngày cập nhật |

### 2.3. Bảng `tags` - Thẻ phân loại

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã tag |
| name | VARCHAR(50) | UNIQUE, NOT NULL | Tên tag |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |

### 2.4. Bảng `blog_post_tags` - Quan hệ bài viết - tag

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| blog_post_id | INT | PK, FK → blog_posts(id) | Mã bài viết |
| tag_id | INT | PK, FK → tags(id) | Mã tag |

### 2.5. Bảng `projects` - Dự án

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã dự án |
| title | VARCHAR(255) | NOT NULL | Tiêu đề |
| description | TEXT | NULL | Mô tả |
| thumbnail_url | VARCHAR(500) | NULL | URL ảnh đại diện |
| demo_url | VARCHAR(500) | NULL | URL demo |
| source_url | VARCHAR(500) | NULL | URL source code |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE | Ngày cập nhật |

### 2.6. Bảng `project_tags` - Quan hệ dự án - tag

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| project_id | INT | PK, FK → projects(id) | Mã dự án |
| tag_id | INT | PK, FK → tags(id) | Mã tag |

### 2.7. Bảng `newsletter_subscribers` - Người đăng ký bản tin

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã đăng ký |
| email | VARCHAR(255) | UNIQUE, NOT NULL | Địa chỉ email |
| is_active | TINYINT(1) | DEFAULT 1 | Trạng thái đăng ký |
| subscribed_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày đăng ký |
| unsubscribed_at | TIMESTAMP | NULL | Ngày hủy đăng ký |

### 2.8. Bảng `profiles` - Thông tin cá nhân

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã profile |
| full_name | VARCHAR(100) | NOT NULL | Họ tên đầy đủ |
| avatar_url | VARCHAR(500) | NULL | URL ảnh đại diện |
| bio | TEXT | NULL | Giới thiệu bản thân |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE | Ngày cập nhật |

### 2.9. Bảng `skills` - Kỹ năng

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã kỹ năng |
| profile_id | INT | FK → profiles(id) | Mã profile |
| description | VARCHAR(500) | NOT NULL | Mô tả kỹ năng |
| sort_order | INT | DEFAULT 0 | Thứ tự sắp xếp |

### 2.10. Bảng `experiences` - Kinh nghiệm

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã kinh nghiệm |
| profile_id | INT | FK → profiles(id) | Mã profile |
| description | VARCHAR(500) | NOT NULL | Mô tả kinh nghiệm |
| sort_order | INT | DEFAULT 0 | Thứ tự sắp xếp |

### 2.11. Bảng `educations` - Học vấn

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|-----|---------------|-----------|-------|
| id | INT | PK, AUTO_INCREMENT | Mã học vấn |
| profile_id | INT | FK → profiles(id) | Mã profile |
| description | VARCHAR(500) | NOT NULL | Mô tả học vấn |
| sort_order | INT | DEFAULT 0 | Thứ tự sắp xếp |

## 3. Quan hệ giữa các bảng

| Quan hệ | Kiểu | Mô tả |
|---------|------|-------|
| authors → blog_posts | 1:N | Một tác giả có nhiều bài viết |
| blog_posts ↔ tags | N:N | Qua bảng blog_post_tags |
| projects ↔ tags | N:N | Qua bảng project_tags |
| profiles → skills | 1:N | Một profile có nhiều skills |
| profiles → experiences | 1:N | Một profile có nhiều experiences |
| profiles → educations | 1:N | Một profile có nhiều educations |

## 4. Indexes

- `blog_posts.slug` - UNIQUE INDEX (tìm kiếm bài viết theo slug)
- `blog_posts.is_published` - INDEX (lọc bài viết đã xuất bản)
- `blog_posts.is_featured` - INDEX (lọc bài viết nổi bật)
- `blog_posts.published_at` - INDEX (sắp xếp theo ngày)
- `newsletter_subscribers.email` - UNIQUE INDEX (kiểm tra email trùng)
- `tags.name` - UNIQUE INDEX (kiểm tra tag trùng)
