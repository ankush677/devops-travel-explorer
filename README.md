# 🌍 DevOps Travel Explorer

A full-stack travel exploration web application built using **HTML, CSS, JavaScript, Node.js, and Express.js**, and deployed using modern **DevOps and cloud technologies**.

The project demonstrates the complete journey from **development → containerization → cloud deployment → monitoring**.

---

## 🚀 Features

* 🌍 Explore travel destinations
* 🖥️ Responsive and user-friendly interface
* ⚡ Fast Express.js backend
* 📂 Static frontend serving using Express
* 🐳 Docker containerization
* ☁️ AWS EC2 cloud deployment
* 🔄 Automated deployment using GitHub Actions
* 📊 AWS CloudWatch monitoring
* 🐧 Linux-based server environment

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### DevOps & Cloud

* Docker
* Docker Compose
* Git & GitHub
* GitHub Actions
* AWS EC2
* AWS CloudWatch
* Linux / Ubuntu

---

## 🏗️ Project Architecture

```text
                👨‍💻 Developer
                     │
                     ▼
               GitHub Repository
                     │
                     ▼
             GitHub Actions (CI/CD)
                     │
                     ▼
                  Docker
                     │
                     ▼
              AWS EC2 (Ubuntu)
                     │
                     ▼
             Node.js + Express
                     │
                     ▼
              🌍 Travel Explorer
                     │
                     ▼
              AWS CloudWatch
                (Monitoring)
```

---

## 📁 Project Structure

```text
devops-travel-explorer/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server/
│   └── server.js
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
├── .gitignore
│
└── .github/
    └── workflows/
        └── deploy.yml
```

---

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/devops-travel-explorer.git
```

### 2. Navigate to the project

```bash
cd devops-travel-explorer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server/server.js
```

The application will be available at:

```text
http://localhost:3000
```

---

## 🐳 Run Using Docker

Build the Docker image:

```bash
docker build -t travel-explorer .
```

Run the container:

```bash
docker run -p 3000:3000 travel-explorer
```

Or using Docker Compose:

```bash
docker compose up --build
```

Then open:

```text
http://localhost:3000
```

---

## ☁️ AWS Deployment

The application is deployed on an **AWS EC2 Ubuntu server**.

Deployment workflow:

```text
GitHub
   ↓
GitHub Actions
   ↓
Docker Image
   ↓
AWS EC2
   ↓
Docker Container
   ↓
Express Server
   ↓
Live Application
```

The EC2 instance provides the cloud infrastructure required to host the application, while Docker ensures a consistent runtime environment.

---

## 🔄 CI/CD Pipeline

GitHub Actions is used to automate the deployment process.

Whenever changes are pushed to the repository:

1. Code is pushed to GitHub
2. GitHub Actions workflow is triggered
3. Application is prepared for deployment
4. Docker is used to run the application
5. Updated application is deployed on AWS EC2

This reduces manual deployment effort and demonstrates the fundamentals of **Continuous Integration and Continuous Deployment (CI/CD)**.

---

## 📊 Monitoring

**AWS CloudWatch** is used for monitoring the deployed application and server environment.

Monitoring helps track:

* Server health
* Application logs
* System activity
* Deployment/runtime issues

---

## 🎯 What I Learned

Through this project, I gained practical experience in:

* Building a full-stack web application
* Creating and managing an Express.js server
* Working with Linux/Ubuntu environments
* Creating Docker images and containers
* Using Docker Compose
* Deploying applications on AWS EC2
* Configuring cloud infrastructure
* Setting up GitHub Actions workflows
* Understanding CI/CD pipelines
* Monitoring applications using AWS CloudWatch
* Managing code using Git and GitHub

---

## 🔮 Future Improvements

* 🔐 Add user authentication
* 🗄️ Integrate a database
* 🗺️ Add interactive maps
* 🔎 Add destination search and filtering
* 🌤️ Integrate weather APIs
* 🧳 Add trip planning functionality
* 📱 Improve mobile responsiveness
* 🚀 Implement more advanced CI/CD automation
* 📈 Add application performance monitoring

---

## 👨‍💻 Author

**Ankush Sharma**

B.Tech Computer Science & Engineering

Interested in **Full-Stack Development, DevOps, Cloud Computing, and Software Engineering**.

---

## ⭐ If You Like This Project

If you found this project useful or interesting, consider giving the repository a ⭐.

```text
Built with ❤️ while learning Full Stack Development & DevOps
```
