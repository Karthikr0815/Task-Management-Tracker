# 📋 Task Management Tracker

A modern, responsive, and fully functional **Task Management Tracker** built using **Angular 21** and **Angular Material**.

This project uses a standalone component architecture with local storage for data persistence to simulate real-world task management features like creating, viewing, and updating tasks.

---

# ✨ Features

### 📝 Task Creation
Users can create new tasks with details like title, description, priority, and due date.

### 📋 Task Viewing
View a comprehensive list of all your created tasks in a table format with easy-to-read statuses and priorities.

### ✏️ Edit & Update Tasks
Modify existing task details, change priorities, or update due dates.

### ❌ Delete Tasks
Remove tasks that are no longer needed from the tracker.

### 🎨 Modern UI/UX
Styled using **Angular Material components** for a clean, responsive, and intuitive user experience.

---

# 🛠 Technology Stack

| Technology | Description |
|------------|-------------|
| Angular | Frontend framework |
| Angular Material | UI component library |
| Local Storage | Data persistence |
| CSS | Styling |
| Jasmine / Karma | Unit testing |

**Versions Used**

- Angular `v18.0.0`
- Node.js `v18+`
- npm `v9+`

---

## 🏗️ Architecture Diagram

```mermaid
graph TD
    User([👤 User / Browser])

    subgraph "💻 Frontend (Angular 21)"
        UI["🧩 Components<br/>(Task Form, List, Detail)"]
        Services["⚙️ Services<br/>(TaskService for state & local storage)"]
        Pipes["🚰 Pipes<br/>(Filter Tasks)"]
        Directives["✨ Directives<br/>(Highlight Overdue/Priority)"]
        Models["📦 Models<br/>(Task Interfaces)"]
    end

    subgraph "⚙️ Data Persistence"
        LocalStorage[("📁 Browser Local Storage")]
    end

    User -->|Interacts with| UI
    UI -->|Injects| Services
    Services -->|Reads/Writes| LocalStorage
    UI -->|Transforms data| Pipes
    UI -->|Enhances UI| Directives
```

---

# 🚀 Getting Started

Follow the instructions below to run the project locally.

---

# 📋 Prerequisites

Make sure you have the following installed:

### Install Node.js
Download from:

```
[https://nodejs.org](https://nodejs.org)
```

Check versions:

```bash
node -v
npm -v
```

### Install Angular CLI

```bash
npm install -g @angular/cli
```

Verify installation:

```bash
ng version
```

---

# 📥 Installation

### 1️⃣ Clone the repository

```bash
git clone <your-repository-url>
```

### 2️⃣ Navigate to the project folder

```bash
cd Task_Management_Tracker_L-T
```

### 3️⃣ Install project dependencies

```bash
npm install
```

---

# 💻 Run the Project Locally

Run the following command in the project root directory.

```bash
npm start
```

or

```bash
ng serve
```

Angular development server will start at:

```
http://localhost:4200
```

---

# 🌐 Open the Application

Once the server is running, open your browser:

```
http://localhost:4200
```

The application supports **live reload**, so changes in code will automatically refresh the page.

---

# 📂 Project Structure

```
Task_Management_Tracker_L-T
│
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar
│   │   │   ├── task-detail
│   │   │   ├── task-form
│   │   │   └── task-list
│   │   │
│   │   ├── directives/
│   │   │   ├── highlight.directive.ts
│   │   │
│   │   ├── guards/
│   │   │   ├── task-edit.guard.ts
│   │   │
│   │   ├── models/
│   │   │   ├── category.model.ts
│   │   │   ├── task.model.ts
│   │   │   └── user.model.ts
│   │   │
│   │   ├── pipes/
│   │   │   ├── filter-tasks.pipe.ts
│   │   │
│   │   ├── services/
│   │   │   ├── task.service.ts
│   │   │
│   │   └── app.routes.ts
│
└── package.json
```

---

# 📦 Important Files

### `services/task.service.ts`

Handles **task state and local storage logic**.

### `app.routes.ts`

Defines the **application routing**.

---

# 🧪 Testing

Run unit tests:

```bash
ng test
```

---

# 📦 Build for Production

To generate a production build:

```bash
npm run build
```

The compiled files will be generated inside:

```
dist/
```

---

# 👨💻 Development Notes

* Angular Material is used for all major UI components (cards, forms, tables).
* State is maintained locally via `localStorage` for ease of development and demonstration.
* CSS is used for styling and responsive layouts.

---

# ⭐ Future Improvements

* Add a mock backend like JSON Server for real REST API interaction.
* Implement user authentication.
* Categorize tasks via categories.
