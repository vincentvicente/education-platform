# Welcome to your project

## How can I edit this code?

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Database Design

### Entity Relationship Diagram

```
┌─────────────────┐         ┌─────────────────┐
│      Users      │         │     Children    │
├─────────────────┤         ├─────────────────┤
│ id (PK)         │◄────────┤ id (PK)         │
│ name            │         │ user_id (FK)    │
│ email           │         │ name            │
│ phone_number    │         │ age             │
│ password        │         │ gender          │
│ wechat_id       │         │ residence       │
│ is_wechat_only  │         │ education_bg    │
│ created_at      │         │ education_goal  │
│ updated_at      │         │ created_at      │
└─────────────────┘         │ updated_at      │
         │                  └─────────────────┘
         │                          ▲
         │                          │
         └────────── One-to-Many ───┘
         (One user can have multiple children)
```

### Database Schema

#### Users Table
- **id** (UUID, Primary Key): Unique identifier for each user
- **name** (VARCHAR): User's full name
- **email** (VARCHAR): User's email address (unique)
- **phone_number** (VARCHAR): User's phone number
- **password** (VARCHAR): Hashed password for authentication
- **wechat_id** (VARCHAR): WeChat ID for social login (optional)
- **is_wechat_only** (BOOLEAN): Flag for WeChat-only users
- **created_at** (TIMESTAMP): Record creation time
- **updated_at** (TIMESTAMP): Record last update time

#### Children Table
- **id** (UUID, Primary Key): Unique identifier for each child
- **user_id** (UUID, Foreign Key): References Users.id
- **name** (VARCHAR): Child's name
- **age** (INTEGER): Child's age (0-18)
- **gender** (ENUM): Child's gender ('male', 'female')
- **residence** (VARCHAR): Current residence location
- **education_background** (TEXT): Detailed education history
- **education_goal** (TEXT): Future education plans
- **created_at** (TIMESTAMP): Record creation time
- **updated_at** (TIMESTAMP): Record last update time

### Relationships
- **One-to-Many**: One user can register multiple children
- **Foreign Key Constraint**: Children.user_id references Users.id with CASCADE delete
