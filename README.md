# Nebula Notes

An interactive experience of the mind. Explore the infinite possibilities of your ideas.

## Features

-   **Cosmic UI**: A beautiful, star-filled interface for capturing thoughts.
-   **Ideation Tracker**: Organize ideas from initial thought to completion.
-   **MongoDB Integration**: Powered by MongoDB for flexible and persistent data storage.
-   **Authentication**: Secure authentication for accessing your ideas.

## Tech Stack

-   **Framework**: Next.js (App Router)
-   **Database**: MongoDB
-   **Icons**: Lucide React
-   **Styling**: Tailwind CSS & Radix UI

## Getting Started

### Prerequisites

-   Node.js installed
-   MongoDB Cluster (Connection string required)

### Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up your `.env` file with the following variables:
    ```env
    MONGODB_URI="your_mongodb_connection_string"
    MONGODB_DB="nebula"
    NEXT_PUBLIC_BYPASS_AUTH="false" # Set to 'true' for local development, but ensure it's 'false' in production!
    ```

**Important:**

-   Never commit your `.env` file to the repository.
-   In production environments, use secure methods for managing environment variables, such as platform-specific configuration settings (e.g., Vercel, Netlify, AWS).

4.  Run the development server:
    ```bash
    npm run dev
    ```