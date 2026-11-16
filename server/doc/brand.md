# Brand API Spec

Semua endpoint membutuhkan sesi Better Auth yang aktif. Kirim cookie sesi dari proses login pada setiap request.

## Create Brand

Endpoint: `POST /api/brand`

Request Body:

```json
{
  "name": "Apple"
}
```

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "Apple"
  }
}
```

## List Brand

Endpoint: `GET /api/brand`

Response Body (Success):

```json
{
  "data": [
    {
      "id": 1,
      "name": "Apple"
    }
  ]
}
```

## Get Brand

Endpoint: `GET /api/brand/:id`

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "Apple"
  }
}
```

## Update Brand

Endpoint: `PUT /api/brand/:id`

Request Body:

```json
{
  "name": "Apple Inc."
}
```

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "Apple Inc."
  }
}
```

## Delete Brand

Endpoint: `DELETE /api/brand/:id`

Response Body (Success):

```json
{
  "message": "Brand deleted successfully"
}
```

## Error Response

```json
{
  "message": "Unauthorized"
}
```

```json
{
  "message": "Brand not found"
}
```

Validasi input yang gagal juga mengembalikan status `400` dengan field `message`.
