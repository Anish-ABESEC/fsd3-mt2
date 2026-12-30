# Campus Lost and Found Portal (`fsd3-mt2`)

A full-stack **Campus Lost and Found Portal** built for the **Full Stack Development – MT2 Practical Examination** using **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

Students can report lost or found items on campus, browse and filter submitted reports, inspect complete item details, update item resolution status (`Open`, `Claimed`, `Returned`), and delete reports. The backend also includes a live dashboard statistics API and a separate **Student Registration REST API** module connected to MongoDB.

---

## Live Deployment URLs

| Service | URL |
| --- | --- |
| **Live Frontend (Render Static Site)** | https://fsd3-mt2-frontend-j8f3.onrender.com |
| **Live Backend API (Render Web Service)** | https://fsd3-mt2-backend-57rn.onrender.com |
| **Backend Health Check** | https://fsd3-mt2-backend-57rn.onrender.com/api/health |
| **GitHub Repository** | https://github.com/Anish-ABESEC/fsd3-mt2 |

---

## Features

### 1. Live Dashboard
- Fetches real-time statistics from MongoDB via `GET /api/dashboard`
- Displays 5 metric cards:
  - Total Item Reports
  - Total Lost Items
  - Total Found Items
  - Total Open Reports
  - Total Returned Items
- Recent Reports table showing item name, report type, category, location, status, and quick link to item details
- Loading and error states with retry support

### 2. Report Lost or Found Item
- Validated form with all required fields: `itemName`, `description`, `reportType`, `category`, `location`, `reportDate`, `studentName`, `rollNumber`, and `contactEmail`
- Prevents empty submissions and validates email format
- Automatically sets initial status to **`Open`** on the backend (users cannot override it)
- Displays clear success/error feedback and clears the form after submission

### 3. Browse, Search & Filter Items
- Displays all reports fetched from MongoDB
- Live search by item name
- Filter by report type (`All`, `Lost`, `Found`)
- Filter by category (`All`, `Electronics`, `ID Card`, `Books`, `Bags`, `Accessories`, `Other`)
- Clear status badges (`Open`, `Claimed`, `Returned`) and report type labels (`Lost`, `Found`)
- View Details action and Delete action with confirmation modal
- Empty state when no matching items are found

### 4. Item Details & Status Management
- Displays complete item information, student contact details, and timestamps (`createdAt`, `updatedAt`)
- Allows updating status (`Open`, `Claimed`, `Returned`) via `PUT /api/items/:id`
- Refreshes the displayed status immediately after updating
- Allows deleting the report with confirmation

### 5. Student Registration REST API Module
- Separate Mongoose `Student` model (`students` collection)
- Full CRUD REST APIs under `/api/students`
- Prevents duplicate roll numbers and email addresses

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React.js, Vite, JavaScript, React Hooks (`useState`, `useEffect`, `useCallback`), React Router DOM, Fetch API, CSS |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose, CORS, dotenv |
| **Database** | MongoDB Atlas (`CampusLostFoundDB`) |
| **Deployment** | Render (Backend Web Service + Frontend Static Site) |

---

## Folder Structure

```text
fsd3-mt2/
│
├── frontend/
│   ├── public/
│   │   └── _redirects
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ItemForm.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatusBadge.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReportItem.jsx
│   │   │   ├── BrowseItems.jsx
│   │   │   └── ItemDetails.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── item.service.js
│   │   │   └── dashboard.service.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── Item.js
│   │   └── Student.js
│   │
│   ├── controllers/
│   │   ├── item.controller.js
│   │   ├── dashboard.controller.js
│   │   └── student.controller.js
│   │
│   ├── routes/
│   │   ├── item.routes.js
│   │   ├── dashboard.routes.js
│   │   └── student.routes.js
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
├── render.yaml
└── README.md
```

---

## MongoDB Setup (`CampusLostFoundDB`)

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/atlas) (or use a local MongoDB instance).
2. Create a free M0 cluster.
3. Under **Database Access**, create a database user with a username and password.
4. Under **Network Access**, add your IP address (or `0.0.0.0/0` so Render can connect).
5. Copy the connection string and specify the database name `CampusLostFoundDB`:

```text
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusLostFoundDB?retryWrites=true&w=majority
```

> **Note:** The backend explicitly sets `{ dbName: 'CampusLostFoundDB' }` in `backend/config/db.js`, ensuring the `items` and `students` collections are always stored in `CampusLostFoundDB`.

---

## Environment Variables

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and update the values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusLostFoundDB?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env` and update the value:

```env
VITE_API_URL=http://localhost:5000
```

> Do **not** commit `.env` files to GitHub. Only `.env.example` files belong in the repository.

---

## Installation & Running Locally

Open two terminals from the project root (`fsd3-mt2/`).

### 1. Backend Setup & Run

```bash
cd backend
npm install
npm run dev
```

For production mode:

```bash
npm start
```

The backend API runs at `http://localhost:5000`. Verify health status at:

`http://localhost:5000/api/health`

### 2. Frontend Setup & Run

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

To build for production:

```bash
npm run build
```

---

## REST API Endpoints

### Health Check
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns server and database connection status |

### Item APIs (`items` collection)
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/items` | Create a new lost/found item report (auto-sets `status: "Open"`) |
| `GET` | `/api/items` | Get all item reports (optional query params: `search`, `reportType`, `category`, `status`) |
| `GET` | `/api/items/:id` | Get full details of a single item report |
| `PUT` | `/api/items/:id` | Update item details or status (`Open`, `Claimed`, `Returned`) |
| `DELETE` | `/api/items/:id` | Delete an item report |

### Dashboard API
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Returns `totalReports`, `totalLost`, `totalFound`, `totalOpen`, `totalReturned`, and `recentReports` |

### Student Registration APIs (`students` collection)
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/students` | Register a student (`studentName`, `rollNumber`, `email`, `department`, `year`) — prevents duplicates |
| `GET` | `/api/students` | Get all registered students |
| `GET` | `/api/students/:id` | Get a single student by ID |
| `PUT` | `/api/students/:id` | Update student details |
| `DELETE` | `/api/students/:id` | Delete a student |

### HTTP Status Codes Used
- `200 OK` – Successful GET, PUT, and DELETE requests
- `201 Created` – Successful POST resource creation
- `400 Bad Request` – Validation errors or invalid ObjectId format
- `403 Forbidden` – Disallowed CORS origin
- `404 Not Found` – Resource or route not found
- `409 Conflict` – Duplicate student roll number or email
- `500 Internal Server Error` – Unexpected server error

---

## Render Deployment Instructions

You can deploy manually as two separate Render services (recommended for exam submission) or use the included `render.yaml` Blueprint.

### 1. Deploy Backend (Render Web Service)
1. Push this repository (`fsd3-mt2`) to GitHub.
2. Go to [Render Dashboard](https://dashboard.render.com/) → **New +** → **Web Service**.
3. Connect your `fsd3-mt2` GitHub repository.
4. Configure:
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add **Environment Variables**:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = `<your MongoDB Atlas connection string>`
   - `FRONTEND_URL` = `<your deployed frontend Render URL>` (update after deploying frontend)
6. Deploy and copy your backend URL (e.g., `https://fsd3-mt2-backend.onrender.com`).
7. Verify `https://<your-backend-url>/api/health` returns `"status": "OK"`.

### 2. Deploy Frontend (Render Static Site)
1. In Render Dashboard → **New +** → **Static Site**.
2. Connect the same `fsd3-mt2` GitHub repository.
3. Configure:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add **Environment Variable**:
   - `VITE_API_URL` = `<your deployed backend Render URL>` (without trailing slash)
5. Under **Redirects / Rewrites**, verify SPA rewrite rule exists (`frontend/public/_redirects` is also included):
   - **Source:** `/*`
   - **Destination:** `/index.html`
   - **Action:** `Rewrite`
6. Deploy and copy your frontend URL.
7. Go back to the **backend** service → **Environment** → set `FRONTEND_URL` to your frontend URL so CORS allows requests from production.

---

## GitHub Submission Instructions

1. Replace `[ENTER YOUR ACTUAL ROLL NUMBER]` in `frontend/src/components/Footer.jsx` with your actual roll number.
2. Initialize Git in the root folder (`fsd3-mt2/`):

   ```bash
   git init
   git add .
   git status
   ```

   Confirm that `node_modules/` and `.env` files are **NOT** staged.

3. Commit and push to your GitHub repository named `fsd3-mt2`:

   ```bash
   git commit -m "Initial commit: Campus Lost and Found Portal"
   git branch -M main
   git remote add origin [https://github.com/Anish-ABESEC/fsd3-mt2.git](https://github.com/Anish-ABESEC/fsd3-mt2.git)
   git push -u origin main
   ```

4. Open the repository on GitHub and verify that `frontend/`, `backend/`, and `README.md` are visible with all source files.
5. Submit the GitHub repository URL on the exam form.

---

## Author

- **Anish Kumar Singh** (Roll Number: ¨0320100200, GitHub: Anish-ABESEC)
