# API FE TEST — Bullion Ecosystem (Postman Documenter → Markdown)

Dibuat dari screenshot Postman Documenter yang kamu kirim.

- **Base URL**: `https://api-test.bullionecosystem.com`
- Variabel di Postman: `{{base_url}}`, `{{token}}`

> Semua endpoint **Admin** membutuhkan **Authorization: Bearer Token** (`token` dari endpoint Login).

---

## Ringkasan Endpoint

### Auth
- `POST /api/v1/auth/register` — register user (multipart/form-data)
- `POST /api/v1/auth/login` — login (JSON) → dapat `token`

### Admin (butuh Bearer token)
- `GET /api/v1/admin` — get users list (query: `offset`, `limit`)
- `GET /api/v1/admin/:id` — get detailed user
- `PUT /api/v1/admin/:id/update` — update user
- `DELETE /api/v1/admin/:id/delete` — delete user

### Utility
- `GET /api/v1/check` — check health

---

## Authentication

### Bearer Token
Untuk endpoint `Admin/*`, kirim header:

```http
Authorization: Bearer <token>
```

Token didapat dari response endpoint **Login**.

---

## Password (WAJIB: SHA-256)

Field `password` pada **Login** dan **Register** dikirim dalam bentuk **SHA-256 hex string** (64 karakter).

Contoh:
- Plain: `admin123`
- SHA-256: `240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9`

> Di frontend (browser) kamu bisa pakai `crypto.subtle.digest('SHA-256', ...)`.

---

## Format Response Umum

### Response sukses (contoh pola)
Beberapa endpoint mengembalikan envelope seperti:

```json
{
  "status": 200,
  "iserror": false,
  "message": "…",
  "data": { }
}
```

### Response error (contoh pola)
Untuk sebagian error (contoh saat update), formatnya:

```json
{
  "err_code": "001",
  "err_message": "pengguna tidak ditemukan",
  "err_message_en": "user not found"
}
```

---

# Detail Endpoint

## 1) GET Check Health

**Method**: `GET`  
**Path**: `/api/v1/check`  
**Auth**: tidak terlihat membutuhkan token (di screenshot tidak ada Authorization)

**Example Request (cURL)**
```bash
curl --location -g '{{base_url}}/api/v1/check'
```

**Example Response**
- Tidak ada response body (“This request doesn't return any response body”).

---

## 2) POST Register

**Method**: `POST`  
**Path**: `/api/v1/auth/register`  
**Auth**: tidak ada (register publik)  
**Content-Type**: `multipart/form-data` (karena ada upload `photo`)

### Body (form-data)

| Field | Tipe | Contoh / Catatan |
|------|------|-------------------|
| `first_name` | string | contoh: `"Imam"` |
| `last_name` | string | contoh: `"Rachmansyah"` |
| `gender` | string | `male` / `female` |
| `date_of_birth` | string | format **ISOString**, contoh: `"1995-08-31T00:00:00.000Z"` |
| `email` | string | contoh: `rachmansyah@email.com` |
| `phone` | string | contoh: `081234567890` |
| `address` | string | contoh: `"Jl. Suka suka No. 15, Bogor"` |
| `photo` | file | file upload (contoh `.png` pada screenshot) |
| `password` | string | **SHA-256 hex** |

### Example Request (cURL)
```bash
curl --location -g '{{base_url}}/api/v1/auth/register'   --form 'first_name="Imam"'   --form 'last_name="Rachmansyah"'   --form 'gender="male"'   --form 'date_of_birth="1995-08-31T00:00:00.000Z"'   --form 'email="rachmansyah@email.com"'   --form 'phone="081234567890"'   --form 'address="Jl. Suka suka No. 15, Bogor"'   --form 'photo=@"/path/to/user-avatar.png"'   --form 'password="<sha256_hex_password>"'
```

### Example Response (200 OK)
```json
{
  "status": 200,
  "iserror": false,
  "message": "register success",
  "data": {
    "name": "Imam Rachmansyah",
    "email": "rachmansyah@email.com"
  }
}
```

---

## 3) POST Login

**Method**: `POST`  
**Path**: `/api/v1/auth/login`  
**Auth**: tidak ada (login publik)  
**Content-Type**: `application/json`

### Body (raw JSON)

| Field | Tipe | Catatan |
|------|------|---------|
| `email` | string | email user/admin |
| `password` | string | **SHA-256 hex** |

### Example Request (cURL)
```bash
curl --location -g '{{base_url}}/api/v1/auth/login'   --data-raw '{
    "email": "admin@email.com",
    "password": "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"
  }'
```

### Example Response (200 OK)
```json
{
  "status": 200,
  "iserror": false,
  "message": "login success",
  "data": {
    "name": "Imam Rachmansyah",
    "email": "rachmansyah@email.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9. …"
  }
}
```

> Simpan `token` untuk dipakai di endpoint Admin.

---

## 4) GET Get Users List (Admin)

**Method**: `GET`  
**Path**: `/api/v1/admin`  
**Auth**: **Bearer Token**  
**Query params**: `offset`, `limit`

### Query Params

| Param | Tipe | Contoh |
|------|------|--------|
| `offset` | number | `5` |
| `limit` | number | `5` |

### Example Request (cURL)
```bash
curl --location -g '{{base_url}}/api/v1/admin?offset=5&limit=5'   --header 'Authorization: Bearer {{token}}'
```

### Example Response (200 OK)
> Di screenshot, list item terlihat memuat minimal field berikut.

```json
{
  "status": 200,
  "iserror": false,
  "message": "get all users success",
  "data": [
    {
      "_id": "64f0114b7f14b2852c7733fa",
      "name": "Imam Rachmansyah",
      "gender": "male",
      "date_of_birth": "1995-08-31T00:00:00.000Z"
    }
  ]
}
```

---

## 5) GET Get Detailed User (Admin)

**Method**: `GET`  
**Path**: `/api/v1/admin/:id`  
**Auth**: **Bearer Token**

### Path Variables

| Variable | Tipe | Contoh |
|----------|------|--------|
| `id` | string | `64f05346c96971813eb52467` |

### Example Request (cURL)
```bash
curl --location -g '{{base_url}}/api/v1/admin/64f0114b7f14b2852c7733fa'   --header 'Authorization: Bearer {{token}}'
```

### Example Response (200 OK)
```json
{
  "status": 200,
  "iserror": false,
  "message": "get user detail success",
  "data": {
    "_id": "64f0114b7f14b2852c7733fa",
    "name": "Imam Rachmansyah",
    "gender": "male",
    "date_of_birth": "1995-08-31T00:00:00.000Z",
    "email": "rachmansyah@email.com",
    "photo": "iVBORw0KGgoAAAANSUhEUgAA…"
  }
}
```

Catatan:
- Field `photo` terlihat berupa string panjang yang mirip **base64** (biasanya bisa di-render jadi image dengan `data:image/*;base64,<photo>`).

---

## 6) PUT Update User (Admin)

**Method**: `PUT`  
**Path**: `/api/v1/admin/:id/update`  
**Auth**: **Bearer Token**  
**Content-Type**: `application/json`

### Path Variables
| Variable | Tipe | Contoh |
|----------|------|--------|
| `id` | string | `64f05346c96971813eb52467` |

### Body (raw JSON)

| Field | Tipe | Contoh |
|------|------|--------|
| `first_name` | string | `"Imamm"` |
| `last_name` | string | `"Rachmansyah"` |
| `gender` | string | `"male"` |
| `date_of_birth` | string | `"1995-08-31T00:00:00.000Z"` |
| `email` | string | `"rachmansyah@email.com"` |
| `phone` | string | `"081234567890"` |
| `address` | string | `"Rumah kita"` |

### Example Request (cURL)
```bash
curl --location -g --request PUT '{{base_url}}/api/v1/admin/64f0114b7f14b2852c7733fa/update'   --header 'Authorization: Bearer {{token}}'   --data-raw '{
    "first_name": "Imamm",
    "last_name": "Rachmansyah",
    "gender": "male",
    "date_of_birth": "1995-08-31T00:00:00.000Z",
    "email": "rachmansyah@email.com",
    "phone": "081234567890",
    "address": "Rumah kita"
  }'
```

### Example Response (error — 400 Bad Request)
```json
{
  "err_code": "001",
  "err_message": "pengguna tidak ditemukan",
  "err_message_en": "user not found"
}
```

> Response sukses untuk update tidak terlihat di screenshot; biasanya status 200 dengan message sukses.

---

## 7) DELETE Delete User (Admin)

**Method**: `DELETE`  
**Path**: `/api/v1/admin/:id/delete`  
**Auth**: **Bearer Token**

### Path Variables
| Variable | Tipe | Contoh |
|----------|------|--------|
| `id` | string | `64f0114b7f14b2852c7733fa` |

### Example Request (cURL)
```bash
curl --location -g --request DELETE '{{base_url}}/api/v1/admin/64f0114b7f14b2852c7733fa/delete'   --header 'Authorization: Bearer {{token}}'
```

### Example Response (200 OK)
```json
{
  "status": 200,
  "iserror": false,
  "message": "delete user success"
}
```

---

## Catatan Implementasi Frontend (Vue)

- Simpan token dari login ke `localStorage`, lalu inject ke semua request Admin via axios interceptor.
- Untuk menampilkan `photo` dari endpoint detail (base64), biasanya:
  - `src = "data:image/png;base64," + photo` *(atau coba `image/jpeg`)*

---

_Dibuat: 2025-12-17 05:26:34_  
