# Product API Spec

Semua endpoint membutuhkan sesi Better Auth yang aktif. Kirim cookie sesi dari proses login pada setiap request.

Field `image` pada Create dan Update dikirim sebagai file `multipart/form-data`. Format yang diizinkan adalah JPEG, PNG, atau WebP dengan ukuran maksimum 5 MB.

## Create Product

Endpoint: `POST /api/product`

Request Body (`multipart/form-data`):

| Field | Type | Required | Example |
| --- | --- | --- | --- |
| name | text | yes | iPhone 17 |
| description | text | yes | Smartphone terbaru dari Apple |
| price | number | yes | 15000000 |
| brandId | number | yes | 1 |
| categoryId | number | yes | 1 |
| image | file | yes | iphone-17.png |

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "iPhone 17",
    "description": "Smartphone terbaru dari Apple",
    "price": 15000000,
    "image": "image-1730000000000-123456789.png",
    "brandId": 1,
    "categoryId": 1
  }
}
```

## List Product

Endpoint: `GET /api/product`

Query Parameters:

| Parameter | Required | Description |
| --- | --- | --- |
| name | no | Filter nama product berdasarkan awalan nama. |
| page | no | Halaman saat ini, default `1`. |
| size | no | Jumlah data per halaman, default `1`, maksimum `100`. |

Response Body (Success):

```json
{
  "data": [
    {
      "id": 1,
      "name": "iPhone 17",
      "description": "Smartphone terbaru dari Apple",
      "price": 15000000,
      "image": "image-1730000000000-123456789.png",
      "brandId": 1,
      "categoryId": 1
    }
  ],
  "paging": {
    "current_page": 1,
    "size": 10,
    "total_page": 1
  }
}
```

## Get Product

Endpoint: `GET /api/product/:id`

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "iPhone 17",
    "description": "Smartphone terbaru dari Apple",
    "price": 15000000,
    "image": "image-1730000000000-123456789.png",
    "brandId": 1,
    "categoryId": 1
  }
}
```

## Update Product

Endpoint: `PUT /api/product/:id`

Request Body (`multipart/form-data`):

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| name | text | yes | Nama product. |
| description | text | yes | Deskripsi product. |
| price | number | yes | Harga product. |
| brandId | number | yes | ID brand. |
| categoryId | number | yes | ID category. |
| image | file | no | Gambar pengganti product. |

Response Body (Success):

```json
{
  "data": {
    "id": 1,
    "name": "iPhone 17 Pro",
    "description": "Smartphone terbaru dari Apple",
    "price": 18000000,
    "image": "image-1730000001000-987654321.webp",
    "brandId": 1,
    "categoryId": 1
  }
}
```

## Delete Product

Endpoint: `DELETE /api/product/:id`

Response Body (Success):

```json
{
  "message": "Product deleted successfully"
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
  "message": "Product not found"
}
```

```json
{
  "message": "Only jpg, png, and webp are allowed"
}
```

Validasi input yang gagal juga mengembalikan status `400` dengan field `message`.
