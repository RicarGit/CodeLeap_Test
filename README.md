# 🚀 CodeLeap Test Frontend

Frontend application built as part of the CodeLeap technical challenge. This project consumes a REST API and allows users to create, list, update, and delete posts.

---

## 🛠️ Tech Stack

* React 19
* TypeScript
* Vite
* TailwindCSS
* TanStack Router
* TanStack Query
* TanStack Form
* Zod
* React Toastify
* date-fns

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/RicarGit/CodeLeap_Test.git
```

Navigate to the project folder:

```bash
cd CodeLeap_Test
```

Install dependencies:

```bash
npm install
```

---

## ⚙️ Environment Variables

This project uses environment variables to configure the API URL.

Create a `.env` file in the root of the project:

```env
VITE_API_URL=https://your-api-url.com
```

> ⚠️ The `VITE_` prefix is required for Vite to expose variables to the frontend.

---

## ▶️ Running the Project

Start the development server:

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173
```

---

## 🏗️ Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 📜 Available Scripts

* `npm run dev` → Start development server
* `npm run build` → Type-check and build for production
* `npm run preview` → Preview production build
* `npm run lint` → Run ESLint

---

## 📁 Project Structure (Overview)

```
src/
│   main.tsx
│   routeTree.gen.ts
│   styles.css
│
├───assets
│       bx_bx-edit.svg
│       ic_baseline-delete-forever.svg
│
├───components
│   │   Button.tsx
│   │   Post.tsx
│   │
│   ├───forms
│   │       PostForm.tsx
│   │       SignupForm.tsx
│   │
│   ├───inputs
│   │       InputText.tsx
│   │       InputTextArea.tsx
│   │
│   ├───modals
│   │       DeleteModal.tsx
│   │       EditModal.tsx
│   │       Modal.tsx
│   │       ModalCard.tsx
│   │
│   └───titles
│           SubTitle.tsx
│           Title.tsx
│
├───config
│       api.ts
│
├───pages
│       MainFeed.tsx
│       NotFound.tsx
│       Signup.tsx
│
├───routes
│   │   index.tsx
│   │   __root.tsx
│   │
│   └───feed
│           index.tsx
│
└───services
    └───posts
            posts.api.ts
            posts.mutations.ts
            posts.queries.ts
```

---

## ✨ Features

* Create posts
* List posts (infinite scroll)
* Update posts
* Delete posts
* Form validation with Zod
* Server state management with TanStack Query
* Toast notifications for feedback

---

## 🌐 Deployment

This project is configured as a Single Page Application (SPA).

When deploying (e.g., on Vercel), make sure to configure route fallback using a `vercel.json` file to avoid 404 errors on refresh.

---

## 📌 Notes

* Do NOT commit your `.env` file
* You can create a `.env.example` to share required environment variables

---

## 📄 License

This project is for study and technical assessment purposes only.
