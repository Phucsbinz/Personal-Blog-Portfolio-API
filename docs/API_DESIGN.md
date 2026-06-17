# THIẾT KẾ RESTful API - Personal Blog & Portfolio

## Base URL: `http://localhost:3000/api/v1`

## Response Format (Chuẩn chung)

### Thành công
```json
{
  "success": true,
  "data": { ... },
  "message": "Success message"
}
```

### Thành công với phân trang
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 6,
    "total": 50,
    "totalPages": 9
  }
}
```

### Lỗi
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Error description"
  }
}
```

---

## 1. BLOG POSTS API

### 1.1. Lấy danh sách bài viết (có phân trang)
```
GET /blog-posts?page=1&limit=6&tag=Design
```

**Query Parameters:**
| Tham số | Kiểu | Mặc định | Mô tả |
|---------|------|----------|-------|
| page | number | 1 | Trang hiện tại |
| limit | number | 6 | Số bài viết mỗi trang |
| tag | string | - | Lọc theo tên tag |

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Bill Walsh leadership lessons",
      "slug": "bill-walsh-leadership-lessons",
      "summary": "Like to know the secrets of transforming...",
      "thumbnail_url": "https://...",
      "is_featured": false,
      "published_at": "2023-01-01T00:00:00Z",
      "author": {
        "id": 1,
        "name": "Alec Whitten",
        "avatar_url": "https://..."
      },
      "tags": [
        { "id": 1, "name": "Leadership" },
        { "id": 2, "name": "Management" }
      ]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 6,
    "total": 50,
    "totalPages": 9
  }
}
```

### 1.2. Lấy bài viết nổi bật (Recent/Featured)
```
GET /blog-posts/featured?limit=4
```

**Response (200):** Trả về danh sách bài viết có `is_featured = true`, sắp xếp theo `published_at DESC`.

### 1.3. Lấy chi tiết bài viết
```
GET /blog-posts/:id
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Grid system for better Design User Interface",
    "slug": "grid-system-for-better-design-ui",
    "summary": "A grid system is a design tool...",
    "content": "<p>Full HTML content of the blog post...</p>",
    "thumbnail_url": "https://...",
    "is_featured": true,
    "is_published": true,
    "published_at": "2023-01-01T00:00:00Z",
    "author": { "id": 1, "name": "Olivia Rhye", "avatar_url": "..." },
    "tags": [
      { "id": 1, "name": "Design" },
      { "id": 2, "name": "Interface" }
    ],
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T00:00:00Z"
  }
}
```

**Response (404):**
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Blog post not found"
  }
}
```

### 1.4. Tạo bài viết mới
```
POST /blog-posts
```

**Request Body:**
```json
{
  "title": "New Blog Post Title",
  "summary": "Short summary...",
  "content": "<p>Full content...</p>",
  "thumbnail_url": "https://...",
  "is_featured": false,
  "is_published": true,
  "author_id": 1,
  "tag_ids": [1, 2, 3]
}
```

**Validation:**
- `title`: bắt buộc, 1-255 ký tự
- `author_id`: bắt buộc, phải tồn tại trong bảng authors
- `tag_ids`: mảng các tag id hợp lệ (nếu có)

**Response (201):** Trả về bài viết vừa tạo.

### 1.5. Cập nhật bài viết
```
PUT /blog-posts/:id
```

**Request Body:** Giống POST, tất cả trường là optional.

**Response (200):** Trả về bài viết đã cập nhật.

### 1.6. Xóa bài viết
```
DELETE /blog-posts/:id
```

**Response (200):**
```json
{
  "success": true,
  "message": "Blog post deleted successfully"
}
```

---

## 2. TAGS API

### 2.1. Lấy danh sách tags
```
GET /tags
```

### 2.2. Tạo tag mới
```
POST /tags
```
**Request Body:**
```json
{ "name": "Design" }
```
**Validation:** `name`: bắt buộc, 1-50 ký tự, unique

### 2.3. Cập nhật tag
```
PUT /tags/:id
```

### 2.4. Xóa tag
```
DELETE /tags/:id
```

---

## 3. AUTHORS API

### 3.1. Lấy danh sách tác giả
```
GET /authors
```

### 3.2. Lấy chi tiết tác giả
```
GET /authors/:id
```

### 3.3. Tạo tác giả mới
```
POST /authors
```
**Request Body:**
```json
{
  "name": "John Doe",
  "avatar_url": "https://..."
}
```
**Validation:** `name`: bắt buộc, 1-100 ký tự

### 3.4. Cập nhật tác giả
```
PUT /authors/:id
```

### 3.5. Xóa tác giả
```
DELETE /authors/:id
```

---

## 4. PROJECTS API

### 4.1. Lấy danh sách projects
```
GET /projects
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "User Experience Design Dashboard Hotel Management",
      "description": "In the context of user experience (UX) design...",
      "thumbnail_url": "https://...",
      "demo_url": "https://...",
      "source_url": "https://...",
      "tags": [
        { "id": 1, "name": "Design" },
        { "id": 2, "name": "Research" }
      ],
      "created_at": "2023-01-01T00:00:00Z"
    }
  ]
}
```

### 4.2. Lấy chi tiết project
```
GET /projects/:id
```

### 4.3. Tạo project mới
```
POST /projects
```
**Request Body:**
```json
{
  "title": "New Project",
  "description": "Project description...",
  "thumbnail_url": "https://...",
  "demo_url": "https://...",
  "source_url": "https://...",
  "tag_ids": [1, 2]
}
```
**Validation:** `title`: bắt buộc, 1-255 ký tự

### 4.4. Cập nhật project
```
PUT /projects/:id
```

### 4.5. Xóa project
```
DELETE /projects/:id
```

---

## 5. NEWSLETTER API

### 5.1. Đăng ký newsletter
```
POST /newsletter/subscribe
```
**Request Body:**
```json
{ "email": "user@example.com" }
```
**Validation:** `email`: bắt buộc, format email hợp lệ, unique

**Response (201):**
```json
{
  "success": true,
  "message": "Subscribed successfully"
}
```

**Response (409 - Email đã tồn tại):**
```json
{
  "success": false,
  "error": {
    "code": "DUPLICATE_EMAIL",
    "message": "Email already subscribed"
  }
}
```

### 5.2. Hủy đăng ký newsletter
```
POST /newsletter/unsubscribe
```
**Request Body:**
```json
{ "email": "user@example.com" }
```

**Response (200):**
```json
{
  "success": true,
  "message": "Unsubscribed successfully"
}
```

---

## 6. PROFILE (ABOUT) API

### 6.1. Lấy thông tin profile
```
GET /profile
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "full_name": "John Doe",
    "avatar_url": "https://...",
    "bio": "As a passionate and experienced UI designer...",
    "skills": [
      { "id": 1, "description": "Extensive experience in UI design..." },
      { "id": 2, "description": "Proficiency in design tools..." }
    ],
    "experiences": [
      { "id": 1, "description": "5 years of experience as a UI designer..." },
      { "id": 2, "description": "Led the design of a successful e-commerce website..." }
    ],
    "educations": [
      { "id": 1, "description": "Bachelor's degree in Graphic Design" },
      { "id": 2, "description": "Certified User Experience Designer (CUED)" }
    ]
  }
}
```

### 6.2. Cập nhật profile
```
PUT /profile
```
**Request Body:**
```json
{
  "full_name": "John Doe",
  "avatar_url": "https://...",
  "bio": "Updated bio text...",
  "skills": [
    { "description": "Skill 1" },
    { "description": "Skill 2" }
  ],
  "experiences": [
    { "description": "Experience 1" }
  ],
  "educations": [
    { "description": "Education 1" }
  ]
}
```

---

## 7. Mã lỗi HTTP

| Mã | Ý nghĩa |
|----|---------|
| 200 | Thành công |
| 201 | Tạo mới thành công |
| 400 | Dữ liệu không hợp lệ (Validation Error) |
| 404 | Không tìm thấy tài nguyên |
| 409 | Xung đột (duplicate) |
| 500 | Lỗi server |
