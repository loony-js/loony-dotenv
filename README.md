# 📦 loony-dotenv

A tiny, fast, zero-dependency utility for loading `.env` files into `process.env` — clean, simple, and reliable.

---

## 🚀 Features

- ⚡ Zero dependencies
- 📁 Loads `.env` files into `process.env`
- 🧼 Handles quotes and whitespace cleanly
- 🛑 Does **not** overwrite existing env variables
- 🪶 Lightweight and minimal API
- 🧩 Works with both CommonJS and ESM projects

---

## 📥 Installation

```bash
npm install loony-dotenv
```

or

```bash
yarn add loony-dotenv
```

---

## 🔧 Usage

### Basic example

```js
import loadEnv from "loony-dotenv";

loadEnv(); // loads "./.env"

// Now you can use:
console.log(process.env.MY_VARIABLE);
```

---

### Custom .env file path

```js
loadEnv("./config/custom.env");
```

---

## 🧪 Example `.env` file

```
PORT=3000
DB_HOST="localhost"
API_KEY='secret-key'
```

---

## 📘 API

### `loadEnv(envPath?: string): void`

| Parameter | Type     | Default | Description             |
| --------- | -------- | ------- | ----------------------- |
| `envPath` | `string` | `.env`  | Path to the `.env` file |

---

## ⚠️ Behavior Notes

- Environment variables **already set** will **not** be overwritten.
- Lines beginning with `#` or empty lines are ignored.
- Quoted values (`"value"` or `'value'`) are automatically unwrapped.

---

## 🛠 How It Works (Simplified)

1. Reads the file synchronously
2. Splits the contents line-by-line
3. Parses `KEY=VALUE` pairs
4. Cleans quotes and whitespace
5. Populates `process.env`

Clean, obvious, predictable.

---

## 🗂 Project Structure Suggestion

```
project/
  ├─ index.mjs
  ├─ .env
  └─ package.json
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to open a pull request or issue on GitHub:

👉 [https://github.com/loony-js/loony-dotenv](https://github.com/loony-js/loony-dotenv)

---

## 📄 License

ISC © Sankar Boro
