# Academic Conference Management Platform

A full-stack conference management application for organizing academic events, participant registrations, paper submissions, and peer reviews.

The repository contains two applications:

- **Frontend:** React 19, Vite, React Router, Tailwind CSS, Axios
- **Backend:** Java 17, Spring Boot 3.2, Spring Security, JWT, Spring Data JPA
- **Database:** In-memory H2 database for development

## Features

- Role-based authentication for administrators, reviewers, and participants
- JWT-based login and protected API requests
- Conference creation and discovery
- Conference registration and attendee tracking
- Paper submission and submission status tracking
- Reviewer assignment and peer-review feedback
- Seeded development users and conferences

## Demo Accounts

The backend seeds these accounts when the database is empty:

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@example.com` | `password` |
| Reviewer | `reviewer@example.com` | `password` |
| Participant | `participant@example.com` | `password` |

The H2 database is in memory, so seeded data is recreated whenever the backend restarts.

## Requirements

- Java 17
- Maven
- Node.js 18 or newer
- npm

## Run the Application

Start the backend and frontend in separate terminals.

### 1. Start the backend

```bash
cd student-platform-backend
mvn spring-boot:run
```

The backend runs at `http://localhost:8080`.

Useful backend URLs:

- API base: `http://localhost:8080/api`
- H2 console: `http://localhost:8080/h2-console`

H2 console settings:

- JDBC URL: `jdbc:h2:mem:studentplatform`
- Username: `root`
- Password: `1010`

### 2. Start the frontend

```bash
cd student-platform-frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Frontend Commands

```bash
npm run dev      # Start the Vite development server
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Main Application Routes

| Route | Purpose |
|---|---|
| `/` | Home page |
| `/admin/login` | Administrator login |
| `/student/login` | Participant login |
| `/register` | Participant registration |
| `/admin` | Administrator dashboard |
| `/student` | Participant dashboard |

## Backend API

The frontend is configured to call `http://localhost:8080/api`.

| Area | Endpoints |
|---|---|
| Authentication | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh-token` |
| Users | `GET /api/users`, `GET /api/users/{id}`, `PUT /api/users/{id}` |
| Conferences | `GET /api/conferences`, `GET /api/conferences/{id}`, `POST /api/conferences` |
| Submissions | `GET /api/submissions`, `GET /api/submissions/{id}`, `POST /api/submissions` |
| Reviews | `GET /api/reviews`, `GET /api/reviews/{id}`, `POST /api/reviews` |

## Project Structure

```text
.
├── student-platform-backend/
│   ├── src/main/java/com/studentplatform/backend/
│   │   ├── controller/       # REST controllers
│   │   ├── dto/              # Authentication request DTOs
│   │   ├── model/            # JPA entities
│   │   ├── repository/       # Spring Data repositories
│   │   ├── security/         # JWT and Spring Security configuration
│   │   └── service/          # Application services
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
└── student-platform-frontend/
    ├── src/
    │   ├── components/
    │   ├── contexts/
    │   ├── pages/
    │   ├── services/
    │   └── utils/
    ├── package.json
    └── vite.config.js
```

## Configuration

The frontend API URL is currently set in `student-platform-frontend/src/services/api.js`:

```js
baseURL: 'http://localhost:8080/api'
```

Backend server and database settings are configured in `student-platform-backend/src/main/resources/application.properties`.

## Troubleshooting

- If port `8080` is occupied, change `server.port` in `application.properties`.
- If port `5173` is occupied, Vite will use another available port and print it in the terminal.
- Ensure the backend is running before logging in or loading conference data.
- Because H2 is in memory, all changes are lost when the backend process stops.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Open a pull request.
