# Siscom Test API Documentation

## Base URL

```
http://localhost:3000
```

## Endpoints

### Kategori (Categories)

#### 1. Get All Categories

```http
GET /kategori
```

**Response**

```json
[
  {
    "id": 1,
    "nama_kategori": "Elektronik"
  },
  {
    "id": 2,
    "nama_kategori": "Pakaian"
  }
]
```

#### 2. Get Category by ID

```http
GET /kategori/{id}
```

**Parameters**

- `id` (path parameter, number) - Category ID

**Response**

```json
{
  "id": 1,
  "nama_kategori": "Elektronik"
}
```

#### 3. Create Category

```http
POST /kategori
```

**Request Body**

```json
{
  "nama_kategori": "Elektronik"
}
```

**Response**

```json
{
  "id": 1,
  "nama_kategori": "Elektronik"
}
```

#### 4. Update Category

```http
PUT /kategori/{id}
```

**Parameters**

- `id` (path parameter, number) - Category ID

**Request Body**

```json
{
  "nama_kategori": "Elektronik Updated"
}
```

**Response**

```json
{
  "id": 1,
  "nama_kategori": "Elektronik Updated"
}
```

#### 5. Delete Category

```http
DELETE /kategori/{id}
```

**Parameters**

- `id` (path parameter, number) - Category ID

**Response**

```
204 No Content
```

### Barang (Items)

#### 1. Get All Items

```http
GET /barang
```

**Response**

```json
[
  {
    "id": 1,
    "nama_barang": "Laptop",
    "kategori_id": 1,
    "stok": 10,
    "kelompok_barang": "Komputer",
    "harga": 15000000,
    "kategori": {
      "id": 1,
      "nama_kategori": "Elektronik"
    }
  }
]
```

#### 2. Get Item by ID

```http
GET /barang/{id}
```

**Parameters**

- `id` (path parameter, number) - Item ID

**Response**

```json
{
  "id": 1,
  "nama_barang": "Laptop",
  "kategori_id": 1,
  "stok": 10,
  "kelompok_barang": "Komputer",
  "harga": 15000000,
  "kategori": {
    "id": 1,
    "nama_kategori": "Elektronik"
  }
}
```

#### 3. Create Item

```http
POST /barang
```

**Request Body**

```json
{
  "nama_barang": "Laptop",
  "kategori_id": 1,
  "stok": 10,
  "kelompok_barang": "Komputer",
  "harga": 15000000
}
```

**Response**

```json
{
  "id": 1,
  "nama_barang": "Laptop",
  "kategori_id": 1,
  "stok": 10,
  "kelompok_barang": "Komputer",
  "harga": 15000000,
  "kategori": {
    "id": 1,
    "nama_kategori": "Elektronik"
  }
}
```

#### 4. Update Item

```http
PUT /barang/{id}
```

**Parameters**

- `id` (path parameter, number) - Item ID

**Request Body**

```json
{
  "nama_barang": "Laptop Updated",
  "kategori_id": 1,
  "stok": 15,
  "kelompok_barang": "Komputer",
  "harga": 16000000
}
```

**Response**

```json
{
  "id": 1,
  "nama_barang": "Laptop Updated",
  "kategori_id": 1,
  "stok": 15,
  "kelompok_barang": "Komputer",
  "harga": 16000000,
  "kategori": {
    "id": 1,
    "nama_kategori": "Elektronik"
  }
}
```

#### 5. Delete Item

```http
DELETE /barang/{id}
```

**Parameters**

- `id` (path parameter, number) - Item ID

**Response**

```
204 No Content
```

#### 6. Update Item Stock

```http
PATCH /barang/{id}/stock
```

**Parameters**

- `id` (path parameter, number) - Item ID

**Request Body**

```json
{
  "quantity": 5 // Positive number to add stock, negative number to reduce stock
}
```

**Response**

```json
{
  "id": 1,
  "nama_barang": "Laptop",
  "kategori_id": 1,
  "stok": 15, // Updated stock value
  "kelompok_barang": "Komputer",
  "harga": 15000000,
  "kategori": {
    "id": 1,
    "nama_kategori": "Elektronik"
  }
}
```

## Error Responses

### Validation Error

```json
{
  "statusCode": 400,
  "message": ["error message"],
  "error": "Bad Request"
}
```

### Not Found Error

```json
{
  "statusCode": 404,
  "message": "Resource not found",
  "error": "Not Found"
}
```

### Rate Limit Error

```json
{
  "statusCode": 429,
  "message": "ThrottlerException: Too Many Requests"
}
```

## Notes

1. All endpoints are protected by rate limiting (100 requests per minute)
2. Request and response bodies use JSON format
3. Authentication is not implemented in this version
4. All number IDs in paths should be positive integers
5. The API enforces data validation:
   - Required fields cannot be empty
   - Stock cannot be negative
   - Price must be positive
   - Category must exist when creating/updating items
