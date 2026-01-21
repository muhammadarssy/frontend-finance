# API Setup

## Environment Variables

Buat file `.env.local` di root project dengan isi:

```env
NEXT_PUBLIC_API_URL=http://localhost:3030
```

## API Endpoints

### Login
- **URL**: `POST /api/v1/auth/login`
- **Body**:
  ```json
  {
    "email": "john.doe@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Login successful",
    "data": {
      "token": "eyJhbGci...",
      "user": {
        "id": "cmkm4bf2l00007dyd5jhi1gkl",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "defaultCurrency": "IDR",
        "timezone": "Asia/Jakarta"
      }
    }
  }
  ```

### Register
- **URL**: `POST /api/v1/auth/register`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "data": {
      "token": "eyJhbGci...",
      "user": {
        "id": "cmkns4wgc00006ziea8ykcynr",
        "name": "John Doe",
        "email": "john.doe1@example.com",
        "defaultCurrency": "IDR",
        "timezone": "Asia/Jakarta",
        "createdAt": "2026-01-21T08:47:16.806Z"
      }
    }
  }
  ```

## Implementation

- **API Client**: `lib/api-client.ts`
- **Auth Store**: `stores/auth-store.ts`
- **Token Storage**: 
  - Zustand persist (user & token)
  - localStorage (auth-token) untuk API client

## Testing

1. Pastikan backend API berjalan di `http://localhost:3030`
2. Jalankan frontend: `npm run dev`
3. Test login dengan credentials yang valid
4. Test register dengan data baru
