# Holding: Reactified (full-stack web application)

*holDING is a massive social network consisting of micro social networks intersecting at the users, for the users.*

![Landing Page Screenshot](./docs/landing_screenshot.png)

## Developers
+ [Douglas MacKrell](https://github.com/DouglasMacKrell)
+ [Briahana Maugé](https://github.com/Briahana-Mauge)
+ [Joseph P. Pasaoa](https://github.com/joseph-p-pasaoa)
+ [Kathy Puma](https://github.com/KathyPuma)

### Roles
+ Tech Lead, Project Manager, Head of UI/UX, PR Review Chief

### Project History
This is a work in progress from 2020: a React rebuild of [holDING](https://github.com/joseph-p-pasaoa/holding_Original__FSW). The About page and the photo API are the parts that exist. In 2026, Joseph moved the client from Create React App to Vite, upgraded to React 19, Express 5 and Node 24, fixed a crash that stopped the server from starting, and added tests and CI.

The original code is at the [`original-2020`](https://github.com/joseph-p-pasaoa/holding_Reactified__FSW/tree/original-2020) tag.

### Tech
+ PostgreSQL
+ Express.js 5
+ Node.js 24
+ React 19 with Vite and Vitest
+ HTML5
+ CSS3
+ CORS
+ Pg-Promise
+ Axios
+ Git / Github
+ Trello

### Setup
+ Use PostgreSQL, Node 24 or later and npm
+ Create the database and start the API at http://localhost:11000
  ```
  $ psql -f database/holding_reactified_db.sql postgres
  $ cd server
  $ npm install
  $ npm start
  ```
+ In a second terminal, start the client at http://localhost:11001
  ```
  $ cd client
  $ npm install
  $ npm start
  ```
+ Run `npm test` in `client` or `server` (the server tests need the database)

### Security Note
This is a local demo. It has no sessions, so any request can add or delete photos. The server listens on localhost only. Do not deploy it as it is.
