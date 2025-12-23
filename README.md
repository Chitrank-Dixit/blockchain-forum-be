# Blockchain Democratic Forum - Backend

This is the backend for the Blockchain Democratic Forum, built with Bun, Hono, PostgreSQL, and other technologies as specified in the `backend-guide.md`.

## Setup

1.  **Install Bun:**
    Follow the instructions on the [Bun website](https://bun.sh/) to install the Bun runtime.

2.  **Install Dependencies:**
    ```bash
    bun install
    ```

3.  **Set up Environment Variables:**
    Copy the `.env.example` file to `.env` and fill in the required values.
    ```bash
    cp .env.example .env
    ```

4.  **Run Migrations:**
    ```bash
    bun run db:migrate
    ```

5.  **Start the Development Server:**
    ```bash
    bun run dev
    ```

## Testing

To run the tests, use the following command:
```bash
bun test
```

## 🔐 Authentication & Authorization

The API uses a wallet-based authentication mechanism.

### Headers Required
- `X-Wallet-Address`: The Ethereum address of the user.
- `X-Signature`: A cryptographic signature of the verification message.
- `X-Timestamp`: The timestamp (ms) used in the signed message.

### How to Authenticate
1.  **Generate Timestamp**: Get current timestamp in milliseconds.
2.  **Create Message**: Format message as `Sign to verify: <timestamp>` (e.g. `Sign to verify: 1703276000000`).
3.  **Sign Message**: Use your Ethereum wallet (e.g., Metamask, Ethers.js) to sign this message.
4.  **Send Request**: Include the signature, address, and timestamp in the headers.

**Note**: Timestamps must be within 5 minutes of server time to prevent replay attacks.

## 🔗 API Documentation

### **Posts**

#### List all posts
```bash
curl -X GET http://localhost:5000/api/posts?page=1&limit=10
```

#### Create a new post
*Requires Authentication headers*
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "X-Wallet-Address: 0x123..." \
  -H "X-Timestamp: 1703276000000" \
  -H "X-Signature: 0x..." \
  -d '{
    "title": "My Blockchain Post",
    "content": "This is the content of the post",
    "ipfsHash": "QmX..."
  }'
```

#### Get a single post
```bash
curl -X GET http://localhost:5000/api/posts/1
```

#### Update a post
*Requires Authentication headers*
```bash
curl -X PUT http://localhost:5000/api/posts/1 \
  -H "Content-Type: application/json" \
  -H "X-Wallet-Address: 0x123..." \
  -H "X-Timestamp: 1703276000000" \
  -H "X-Signature: 0x..." \
  -d '{
    "title": "Updated Title",
    "content": "Updated content"
  }'
```

#### Delete a post
*Requires Authentication headers*
```bash
curl -X DELETE http://localhost:5000/api/posts/1 \
  -H "X-Wallet-Address: 0x123..." \
  -H "X-Timestamp: 1703276000000" \
  -H "X-Signature: 0x..."
```

---

### **Comments**

#### Get comments for a post
```bash
curl -X GET http://localhost:5000/api/posts/1/comments
```

#### Add a comment
*Requires Authentication headers*
```bash
curl -X POST http://localhost:5000/api/posts/1/comments \
  -H "Content-Type: application/json" \
  -H "X-Wallet-Address: 0x123..." \
  -H "X-Timestamp: 1703276000000" \
  -H "X-Signature: 0x..." \
  -d '{
    "content": "This is a comment"
  }'
```

---

### **Votes**

#### Get votes for a post
```bash
curl -X GET http://localhost:5000/api/posts/1/votes
```

#### Vote on a post
*Requires Authentication headers*
```bash
curl -X POST http://localhost:5000/api/posts/1/vote \
  -H "Content-Type: application/json" \
  -H "X-Wallet-Address: 0x123..." \
  -H "X-Timestamp: 1703276000000" \
  -H "X-Signature: 0x..." \
  -d '{
    "direction": 1
  }'
# direction: 1 (Upvote), -1 (Downvote)
```

---

### **Users**

#### Get User Profile
```bash
curl -X GET http://localhost:5000/api/users/0x123...
```

---

### **Search**

#### Search Posts
```bash
curl -X GET "http://localhost:5000/api/search?q=blockchain"
```

---

### **Health Check**

#### Check API Status
```bash
curl -X GET http://localhost:5000/api/health
```
