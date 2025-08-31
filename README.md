# People Directory — NestJS + MongoDB + React (TypeScript)

## Run
1) Start MongoDB: `docker run -d --name mongo -p 27017:27017 mongo:7`
2) Server:
   ```bash
   cd server
   cp .env.example .env
   npm i
   npm run start:dev
   ```
3) Client:
   ```bash
   cd ../client
   npm i
   # optionally: echo "VITE_API_URL=http://localhost:4000" > .env
   npm run dev
   ```

API: http://localhost:4000
UI:  http://localhost:5173