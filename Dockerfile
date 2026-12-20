FROM node:22-alpine AS ui
WORKDIR /ui
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY backend/ backend/
COPY --from=ui /ui/dist frontend/dist
RUN mvn -B -f backend/pom.xml package

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/backend/target/mediguide-1.0.jar /app/app.jar
ENV SERVER_FORWARD_HEADERS_STRATEGY=framework SERVER_SERVLET_SESSION_COOKIE_SECURE=true
USER 10001
ENTRYPOINT ["java","-XX:MaxRAMPercentage=60","-jar","/app/app.jar"]
