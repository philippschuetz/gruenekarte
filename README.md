# Grüne Karte

Karte mit Grünen Erfolgen, Vorhaben und bestehenden Angeboten.

## Screenshots

<div style="display: flex; gap: 10px;">
    <img src="images/mapview-desktop.png" height="400"  alt="desktop"/>
    <img src="images/mapview-mobile.png" height="400"  alt="mobile"/>
</div>

## Embed

This application can also be embedded into existing websites as an iframe.
The "embedding-host" must be allowed by the server hosting this application.

```html

<iframe
        height="800"
        id="gruenekarte"
        src="<deployment-url>"
        title="Grüne Karte"
        width="1100">
</iframe>
```

## Installation

Download and install JDK v21<br>
Download the latest .jar file from and run it:

```bash
java -jar gruenekarte-0.0.0.jar
```

Access the frontend application at http://localhost:8080/ <br>
Access the backend documentation at http://localhost:8080/api/swagger-ui/index.html

## Development

### Backend

Package as jar file

```bash
mvn clean package
```

Run jar file

```bash
java -jar gruenekarte-0.0.0.jar
```

### Frontend

(Run following commands in /frontend)<br>
Install npm dependencies

```bash
npm ci
```

Run frontend project

```bash
npm run start
```

Build frontend project

```bash
npm run build
```

**If hot-reload is not required, the frontend can be accessed at the root url of the backend applications jar build.**