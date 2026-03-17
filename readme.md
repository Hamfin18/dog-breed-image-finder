# 🐶 Dog Breed Image Finder

A simple and elegant web application to explore and discover dog breed images using the **Dog CEO API**. Built with a clean stack and designed for speed, simplicity, and fun.

---

## ✨ Features

- 🔍 Search images by dog breed
- 🐕 Random dog images for inspiration
- ⚡ Fast API integration
- 🎨 Clean UI using EJS templating
- 🔄 Dynamic content rendering

---

## 🛠️ Tech Stack

- **Backend:** Express.js
- **Frontend:** EJS (Embedded JavaScript Templates)
- **HTTP Client:** Axios
- **API:** https://dog.ceo/dog-api

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Hamfin18/dog-breed-image-finder.git
cd main
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the App

```bash
node index.js
```

or (if using nodemon):

```bash
nodemon index.js
```

### 4. Open in Browser

```
http://localhost:3000
```

---

## 📁 Project Structure

```
├── views/          # EJS templates
├── index.js          # Main server file
├── package.json
└── README.md
```

---

## 🔌 API Usage

This app uses the **Dog CEO API** to fetch dog images.

Example endpoint:

```
https://dog.ceo/api/breed/{breed}/images
```

---

## 💡 How It Works

1. User selects a dog breed
2. Server sends request using Axios
3. Data is fetched from Dog API
4. Images are rendered dynamically using EJS

---

## 🤝 Contributing

Feel free to fork this repo and improve it! Pull requests are welcome.

---

## 🙌 Acknowledgements

- Dog CEO API for providing free dog images
- Express.js community
- Open-source contributors everywhere

---

> Made with ❤️ and 🐶
