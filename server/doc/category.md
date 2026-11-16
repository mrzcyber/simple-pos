# Category API Spec

Semua endpoint membutuhkan sesi Better Auth yang aktif. Kirim cookie sesi dari proses login pada setiap request.

## Create Category

Endpoint: `POST /api/category`

Request Body:

```json
{
  "name": "Smartphone"
}
```

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "Smartphone"
  }
}
```

## List Category

Endpoint: `GET /api/category`

Response Body (Success):

```json
{
  "data": [
    {
      "id": 1,
      "name": "Smartphone"
    }
  ]
}
```

## Get Category

Endpoint: `GET /api/category/:id`

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "Smartphone"
  }
}
```

## Update Category

Endpoint: `PUT /api/category/:id`

Request Body:

```json
{
  "name": "Mobile Phone"
}
```

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "Mobile Phone"
  }
}
```

## Delete Category

Endpoint: `DELETE /api/category/:id`

Response Body (Success):

```json
{
  "message": "Category deleted successfully"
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
  "message": "Category not found"
}
```

Validasi input yang gagal juga mengembalikan status `400` dengan field `message`.
