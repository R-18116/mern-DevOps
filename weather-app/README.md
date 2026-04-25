# Weather App with Docker & AWS EC2 Deployment

This project contains a React Vite Frontend and Node.js Express Backend. 
It uses GitHub Actions to automate CI/CD deployments to an AWS EC2 instance.

## Local Development

You need Docker Desktop installed.

1. Clone the repository.
2. Run `docker-compose up -d --build`.
3. Open `http://localhost:5173` (or `http://localhost` if you hit the NGINX port).

*Alternatively, run them separately using `npm install` and `npm run dev` in both `frontend` and `backend` directories.*

---

## AWS EC2 & GitHub Actions Deployment Guide

To get the CI/CD pipeline fully functional, you need to configure an AWS Server and a Docker Hub account.

### 1. Repository Secrets
Navigate to your GitHub repository **Settings > Secrets and variables > Actions** and add the following secrets:
- `DOCKER_HUB_USERNAME`: Your Docker Hub username.
- `DOCKER_HUB_TOKEN`: A Personal Access Token from Docker Hub.
- `EC2_HOST`: The public IP address of your AWS EC2 instance.
- `EC2_USERNAME`: Usually `ubuntu` or `ec2-user`.
- `EC2_SSH_KEY`: The contents of your `.pem` key file used to SSH into EC2.

### 2. EC2 Initial Setup
1. Launch an EC2 instance (e.g., Ubuntu 22.04) and ensure **HTTP (port 80)** traffic is allowed in its Security Group.
2. SSH into your instance.
3. Install Docker:
   ```bash
   sudo apt-get update
   sudo apt-get install docker.io -y
   sudo usermod -aG docker $USER
   ```
4. Install Docker Compose:
   ```bash
   sudo apt install docker-compose -y
   ```
5. Create a folder for the project and copy the `docker-compose.yml` into it so the GitHub Action can run it:
   ```bash
   mkdir ~/weather-app
   # Manually upload or git clone the docker-compose.yml file into this directory
   ```

### 3. Deployment
Whenever you push code changes to the `main` branch, GitHub Actions will:
1. Build the updated Docker images for the Frontend and Backend.
2. Push them to Docker Hub.
3. SSH into your EC2 server to run `docker-compose pull` and `docker-compose up -d`.

Your updated app will be accessible via the instance's public IP address!
