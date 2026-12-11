# Contact Management Dashboard — MainCrafts Java Full Stack Internship Task 3

A beginner-friendly Spring Boot + MySQL + HTML/CSS/JavaScript project.

## Features
- Contact form saves submissions in MySQL.
- `POST /contacts` accepts a contact as JSON and stores it.
- `GET /contacts` returns all saved contacts as JSON.
- Admin dashboard fetches `/contacts` using the JavaScript Fetch API and displays the records in a table.
- Optional `DELETE /contacts/{id}` endpoint lets the dashboard delete a record.
- The frontend is served by Spring Boot, so no separate frontend server or CORS setup is required.

## Requirements
- JDK 17
- MySQL Server and MySQL Workbench (Workbench is optional)
- VS Code
- VS Code Extension Pack for Java (recommended)
- Maven (optional if you use the included Maven Wrapper; this project does not include wrapper files)

## 1. Create / configure the database
1. Start MySQL Server.
2. Open MySQL Workbench and connect to your local server.
3. You may run this SQL (the application can also create the database because `createDatabaseIfNotExist=true` is enabled):

```sql
CREATE DATABASE contact_manager_db;
```

## 2. Set your MySQL password
Open `src/main/resources/application.properties` and replace:

```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

with the password you use for the MySQL `root` account. If your MySQL account has no password, leave the value empty:

```properties
spring.datasource.password=
```

If your MySQL username is not `root`, update `spring.datasource.username` too.

## 3. Open and run in VS Code
1. Extract the ZIP file.
2. Open VS Code.
3. Select **File → Open Folder** and choose the extracted `contact-management-dashboard` folder (the folder containing `pom.xml`).
4. Install the **Extension Pack for Java** if VS Code recommends it.
5. Make sure VS Code is using JDK 17. In a terminal, run:

```bash
java -version
```

6. Open the VS Code terminal (**Terminal → New Terminal**) and run:

```bash
mvn spring-boot:run
```

Wait until the terminal shows that the application has started. Keep this terminal open while using the website.

If `mvn` is not recognized, install Apache Maven and add its `bin` directory to your Windows PATH, then restart VS Code. Alternatively, open the project in IntelliJ IDEA and run `ContactManagerApplication.java`.

## 4. Open the application
- Contact form: http://localhost:8080/
- Admin dashboard: http://localhost:8080/dashboard.html
- JSON API: http://localhost:8080/contacts

Submit a test contact from the contact form. Then open the dashboard and click **Refresh** if needed. The new contact should appear in the table.

## 5. Test the REST API
Open this URL in your browser:

`http://localhost:8080/contacts`

After adding a contact, the response should be JSON similar to:

```json
[
  {
    "id": 1,
    "name": "Anu",
    "email": "anu@example.com",
    "subject": "Internship",
    "message": "I would like to know more.",
    "submittedAt": "2026-12-11T18:30:00"
  }
]
```

The exact date and ID will be different on your computer.

## Project structure

```text
contact-management-dashboard/
├── pom.xml
├── README.md
└── src/
    └── main/
        ├── java/com/maincrafts/contactmanager/
        │   ├── ContactManagerApplication.java
        │   ├── controller/ContactController.java
        │   ├── model/Contact.java
        │   └── repository/ContactRepository.java
        └── resources/
            ├── application.properties
            └── static/
                ├── index.html
                ├── dashboard.html
                ├── styles.css
                ├── app.js
                └── dashboard.js
```

## Common problems

**Access denied for user 'root'**  
The MySQL password in `application.properties` is incorrect. Update it and restart the app.

**Communications link failure / Connection refused**  
Start the MySQL Server service and confirm that it is listening on port `3306`.

**Unknown database**  
Run `CREATE DATABASE contact_manager_db;` in MySQL Workbench and restart the app.

**Port 8080 already in use**  
Stop the other application using port 8080, or change `server.port=8080` in `application.properties` and use the new port in your browser.

**`mvn` is not recognized**  
Install Maven and configure the Windows PATH, then reopen VS Code.

## Important note
This is an internship learning/demo project. The admin dashboard is not protected by login or role-based access. Do not deploy it publicly with real personal contact information until authentication, authorization, and production security have been added.
