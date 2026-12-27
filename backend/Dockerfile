# Etape 1 : on compile le projet et on cree le jar
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn package

# Etape 2 : on garde seulement Java et le jar
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/library.jar library.jar
EXPOSE 8081
CMD ["java", "-jar", "library.jar"]
