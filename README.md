# Nebula Notes

An interactive experience of the mind. Explore the infinite possibilities of your ideas.

## Features

- **Cosmic UI**: A beautiful, star-filled interface for capturing thoughts.
- **Ideation Tracker**: Organize ideas from initial thought to completion.
- **MongoDB Integration**: Powered by MongoDB for flexible and persistent data storage.
- **Bypassed Auth**: Direct access for local development and exploration (Auth redirects to dashboard directly).
- **WSL Ready**: Optimized for development in Windows Subsystem for Linux.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Database**: MongoDB
- **Icons**: Lucide React
- **Styling**: Tailwind CSS & Radix UI

## Getting Started

### Prerequisites

- Node.js installed (WSL recommended)
- MongoDB Cluster (Connection string provided in `.env`)

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file with the following variables:
   ```env
   MONGODB_URI="your_mongodb_connection_string"
   MONGODB_DB="nebula"
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

