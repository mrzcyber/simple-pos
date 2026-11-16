# Authentication API Spec

Server menggunakan Better Auth dengan autentikasi email dan password. Semua endpoint auth berada pada base path `/api/auth`.

Setelah register atau login berhasil, Better Auth mengirim cookie sesi melalui header `Set-Cookie`. Kirim cookie tersebut pada setiap request ke endpoint `/api/brand`, `/api/category`, dan `/api/product` yang membutuhkan autentikasi.

Untuk aplikasi web yang frontend dan backend-nya berbeda origin, request perlu memakai `credentials: "include"` dan origin frontend harus sesuai dengan nilai environment variable `WEB_ORIGIN`. Server saat ini belum memasang middleware CORS Express, sehingga akses browser lintas-origin juga memerlukan konfigurasi CORS atau reverse proxy sebelum digunakan.

## Konfigurasi Environment

| Variable | Description |
| --- | --- |
| `BETTER_AUTH_URL` | URL dasar server Better Auth, misalnya `http://localhost:3000`. |
| `WEB_ORIGIN` | Origin aplikasi web yang dipercaya, misalnya `http://localhost:5173`. |

## Register

Endpoint: `POST /api/auth/sign-up/email`

Request Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```


Response Body (Success):

```json
{
  "token": "session-token",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com",
    "emailVerified": false,
    "createdAt": "2026-11-16T00:00:00.000Z",
    "updatedAt": "2026-11-16T00:00:00.000Z"
  }
}
```

## Login

Endpoint: `POST /api/auth/sign-in/email`

Request Body:

```json
{
  "email": "john@example.com",
  "password": "password123",
  "rememberMe": true
}
```


Response Body (Success):

```json
{
  "redirect": false,
  "token": "session-token",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com",
    "emailVerified": false
  }
}
```

## Get Current Session

Endpoint: `GET /api/auth/get-session`

Kirim cookie sesi dari proses login atau register.

Response Body (Success):

```json
{
  "session": {
    "id": "session-id",
    "userId": "user-id",
    "expiresAt": "2026-11-23T00:00:00.000Z"
  },
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@example.com",
    "emailVerified": false
  }
}
```

## Logout

Endpoint: `POST /api/auth/sign-out`

Kirim cookie sesi yang aktif. Better Auth akan menghapus cookie dan membatalkan sesi tersebut.

## Mengakses Protected API

Contoh request dari browser setelah login:

```js
const response = await fetch("http://localhost:3000/api/brand", {
  credentials: "include"
});
```

Jika cookie sesi tidak ada atau tidak valid, protected API mengembalikan status `401`:

```json
{
  "message": "Unauthorized"
}
```

## Error Response

Endpoint Better Auth mengembalikan status error sesuai kegagalan, misalnya input tidak valid, email telah digunakan, atau email/password tidak cocok. Respons error memiliki field `message`.

```json
{
  "message": "Invalid email or password"
}
```

## Fitur yang Belum Dikonfigurasi

Konfigurasi saat ini belum menyediakan verifikasi email, reset password, maupun login provider sosial. Endpoint dan alur fitur tersebut tidak boleh dianggap tersedia.
