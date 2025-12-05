# eStores WorkHub

eStores WorkHub is a modern, full-stack employee management portal built with Next.js. It provides a clean, role-based interface for administrators and other user types to manage their information and view system activity.

## ✨ Features

- **User Authentication:** Secure sign-up and login functionality for different user roles.
- **Role-Based Access Control:** Differentiated dashboards for Admins, Employees, Colleges, and Industry partners.
- **Admin Dashboard:** A comprehensive view for administrators to monitor all users in the system and check their activity status.
- **User Dashboard:** A personalized view for users to see their profile information.
- **GenAI Ready:** Integrated with Genkit to easily add features powered by Google's generative AI models.
- **Modern UI/UX:** Built with ShadCN UI and Tailwind CSS for a sleek, responsive, and accessible user interface.
- **Next.js Server Actions:** Utilizes modern Next.js features for robust and secure form handling and data mutations.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Generative AI:** [Genkit](https://firebase.google.com/docs/genkit)
- **Authentication:** Next.js Server Actions with cookie-based sessions.

## 🏁 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or later)
- [npm](https://www.npmjs.com/) or another package manager

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <your-repository-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file:

`GEMINI_API_KEY="YOUR_GOOGLE_AI_STUDIO_API_KEY"`

You can get your API key from [Google AI Studio](https://aistudio.google.com/).

### Running the Application

To start the development server, run:

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.

##  credentials Demo Credentials

You can use the following credentials to test the application with different roles:

-   **Admin:**
    -   **Email:** `admin@estores.com`
    -   **Password:** `admin123`
-   **Employee:**
    -   **Email:** `employee@estores.com`
    -   **Password:** `password123`
-   **College:**
    -   **Email:** `college@estores.com`
    -   **Password:** `password123`
-   **Industry:**
    -   **Email:** `industry@estores.com`
    -   **Password:** `password123`
