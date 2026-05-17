# SyntaxUI ⚡

SyntaxUI is a full-stack MERN application that leverages the power of Large Language Models (via the Groq API) to generate complete, standalone HTML pages from simple text prompts. It functions as a dynamic, searchable component library where users can create, view, edit, and preview AI-generated web pages in real-time.



---

## ✨ Features

* **AI-Powered HTML Generation**: Utilizes the Groq API (Llama 3) to generate complete, production-ready HTML files.
* **Interactive Code Editor**: A live code editor with syntax highlighting for HTML, CSS, and JavaScript.
* **Real-time Live Preview**: An `iframe` sandbox that instantly renders the HTML code as you type.
* **Browser Session Ownership**: Only the user who created a page can edit and save changes, based on their browser session.
* **Dynamic Component Library**: All generated pages are saved to a library with features like:
    * **Search**: Instantly filter pages by name or prompt.
    * **Sort**: Organize the library by "Recent" or "Alphabetical" (A-Z) order.
    * **Starring**: Upvote your favorite pages to highlight the best ones.
* **Multiple View Modes**: Switch between a split editor/preview, editor-only, or preview-only layout.
* **Responsive Design**: A modern, clean, and fully responsive user interface.

---

## 🛠️ Tech Stack

* **Frontend:**
    * **React (Vite)**: A fast, modern framework for building user interfaces.
    * **Tailwind CSS**: A utility-first CSS framework for styling.
    * **shadcn/ui**: Accessible and beautifully designed UI components.
    * **Axios**: For making API requests to the backend.
    * **PrismJS & `react-simple-code-editor`**: For syntax highlighting and the interactive editor.

* **Backend:**
    * **Node.js**: JavaScript runtime environment.
    * **Express.js**: Web application framework for building the REST API.
    * **Mongoose**: Object Data Modeling (ODM) library for MongoDB.

* **Database:**
    * **MongoDB Atlas**: Cloud-hosted NoSQL database.

* **AI Service:**
    * **Groq API**: For high-speed large language model inference.

---

## 🚀 Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

* Node.js (v18 or later)
* A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
* A free [Groq API Key](https://console.groq.com/)

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/sudhanshuJha01/syntaxAI.git](https://github.com/sudhanshuJha01/syntaxAI.git)
    cd syntaxui
    ```

2.  **Backend Setup:**
    ```sh
    # Navigate to the server directory
    cd server

    # Install dependencies
    npm install

    # Create a .env file and add your variables (see below)
    touch .env

    # Start the backend server
    npm run dev
    ```

3.  **Frontend Setup:**
    ```sh
    # Navigate to the client directory from the root folder
    cd client

    # Install dependencies
    npm install

    # Create a .env file and add your variables (see below)
    touch .env

    # Start the Frontend development server
    npm run dev
    ```

### Environment Variables

You need to create a `.env` file in both the `server` and `client` directories.

**`server/.env`:**
```env
PORT=8080
MONGO_URI=mongodb_atlas_connection_string
GROQ_API_KEY=groq_api_key_here
