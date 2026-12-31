# Movie Picker

Can't agree on a movie for New Year's Eve? Pick a theme, let everyone suggest a few movies, and draw one at random.

![The winning movie on a cinema sign, with confetti](docs/draw.png)

## Features

- **Themes:** type your own or let the app surprise you.
- **Suggestions:** add movies, with an optional name for who suggested each one.
- **Fair draw:** every movie has the same chance, and the winner is chosen before the animation starts.
- **Redraw:** reject a movie and draw again from the rest.
- **History:** every movie night is saved with its theme, list and draws. You can back it up to a file and load it again.

## Getting started

You need [Node.js](https://nodejs.org) 22.13 or later.

```sh
npm install
npm start
```

Open <http://localhost:4310>.

Node may print a warning that SQLite is experimental. You can ignore it.

## Showing it on a TV

To open the app from another device on your network, run:

```sh
HOST=0.0.0.0 npm start
```

Then go to `http://<your computer's IP address>:4310` on that device.

There is no login, so anyone on the network can see and change your history. Only do this on a network you trust.

## Settings

Set these as environment variables:

| Variable  | Default                | Purpose                          |
| --------- | ---------------------- | -------------------------------- |
| `PORT`    | `4310`                 | Port the server listens on       |
| `HOST`    | `localhost`            | Address the server listens on    |
| `DB_PATH` | `data/movie-nights.db` | Where the database file is saved |

## Development

```sh
npm run dev
```

This starts Vite with live reload and the API on one address. It uses the same database as `npm start`, unless you set `DB_PATH`.

- `src/`: the React app
- `server/`: the API and the SQLite database, using only Node's built-in modules

To change the theme ideas, edit the list at the top of `src/ThemeScreen.jsx`.
