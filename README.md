# Student Management System

A full-stack web application for managing student records with Django REST API backend and React frontend.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete student records
- **Student Information**: Manage registration numbers, names, emails, dates of birth, and departments
- **Responsive Design**: Clean and intuitive user interface
- **REST API**: Well-structured API endpoints for all operations
- **Admin Panel**: Django admin interface for backend management

## Tech Stack

### Backend
- **Django** - Web framework
- **Django REST Framework** - API development
- **SQLite** - Database (default)
- **django-cors-headers** - CORS handling

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client

## Project Structure

```
student-mgmt/
├─ backend/
│  ├─ manage.py
│  ├─ backend/            # Django project settings
│  │  ├─ settings.py
│  │  ├─ urls.py
│  │  └─ ...
│  └─ students/           # Django app for student API
│     ├─ models.py
│     ├─ serializers.py
│     ├─ views.py
│     ├─ admin.py
│     └─ ...
└─ frontend/
   ├─ index.html
   ├─ .env
   └─ src/
      ├─ main.jsx
      ├─ App.jsx
      ├─ services/
      │  └─ api.js
      ├─ components/
      │  └─ Navbar.jsx
      └─ pages/
         ├─ StudentsList.jsx
         ├─ StudentForm.jsx
         └─ StudentDetail.jsx
```

## Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. **Navigate to project directory and create virtual environment:**
   ```bash
   mkdir student-mgmt && cd student-mgmt
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

2. **Install Python dependencies:**
   ```bash
   pip install django djangorestframework django-cors-headers
   ```

3. **Create Django project and app:**
   ```bash
   django-admin startproject backend
   cd backend
   python manage.py startapp students
   ```

4. **Configure settings** (see `backend/settings.py`):
   - Add required apps to `INSTALLED_APPS`
   - Configure CORS middleware
   - Set up REST framework permissions

5. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create superuser (optional):**
   ```bash
   python manage.py createsuperuser
   ```

7. **Start development server:**
   ```bash
   python manage.py runserver
   ```

The API will be available at `http://127.0.0.1:8000/api/`

### Frontend Setup

1. **Navigate back to root and create React app:**
   ```bash
   cd ..  # back to student-mgmt root
   npm create vite@latest frontend -- --template react
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   npm install axios react-router-dom
   ```

3. **Create environment file:**
   ```bash
   # .env
   VITE_API_BASE_URL=http://127.0.0.1:8000/api
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students/` | List all students |
| POST | `/api/students/` | Create a new student |
| GET | `/api/students/{id}/` | Get specific student |
| PUT | `/api/students/{id}/` | Update specific student |
| DELETE | `/api/students/{id}/` | Delete specific student |

### Student Model Fields

- `reg_no` - Registration number (unique)
- `first_name` - First name
- `last_name` - Last name  
- `email` - Email address (unique)
- `date_of_birth` - Date of birth (optional)
- `department` - Department (optional)
- `created_at` - Creation timestamp (auto)

## Usage

1. **Start the backend server** (Django):
   ```bash
   cd backend
   python manage.py runserver
   ```

2. **Start the frontend server** (React):
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the application:**
   - Frontend: http://localhost:5173
   - API: http://127.0.0.1:8000/api/
   - Admin Panel: http://127.0.0.1:8000/admin/

## Features Overview

### Student List
- View all students in a table format
- Quick access to student details
- Edit and delete actions for each student

### Add/Edit Student
- Form-based student creation and editing
- Input validation
- Date picker for date of birth

### Student Details
- Detailed view of individual student information
- Direct link to edit student

### Navigation
- Clean navigation bar
- Breadcrumb-style routing
- Quick access to add new students

## Development

### Running Tests
```bash
# Backend tests
cd backend
python manage.py test

# Frontend tests  
cd frontend
npm test
```

### Code Style
- Backend: Follow PEP 8 guidelines
- Frontend: Use ESLint and Prettier

## Future Enhancements

- [ ] Add search and filtering functionality
- [ ] Implement pagination for large datasets  
- [ ] Add user authentication and authorization
- [ ] Include form validation and error handling
- [ ] Add success/error notifications
- [ ] Implement file upload for student photos
- [ ] Add export functionality (CSV, PDF)
- [ ] Mobile responsiveness improvements
- [ ] Docker containerization
- [ ] Deployment configuration

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository.