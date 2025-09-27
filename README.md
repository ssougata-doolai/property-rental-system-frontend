# Property Rental System Frontend

This is a **ReactJS-based frontend** application for managing property rentals.  
It enables users and administrators to manage property listings, amenities, images, bookings, and more, with a modern UI and API integration.

---

## 🚀 Features
- Beautiful, responsive UI built with **Material-UI** and **Bootstrap**  
- Client-side routing using **React Router DOM**  
- State management with **Redux + Thunk**  
- Data fetching via **Axios**  
- Form handling and validation  
- Image upload and gallery management  
- Logging support via **Redux Logger** for development  

---

## 🛠️ Tech Stack
- React  
- Redux & Redux Thunk  
- React Router DOM  
- Material-UI (Core, Icons, Lab)  
- Bootstrap  
- Axios  

---

## 📂 Project Setup

### 1. Clone the repository
```bash
git clone https://github.com/ssougata-doolai/property-rental-system-frontend.git
cd property-rental-system-frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm start
```
Your app should now be running at **http://localhost:3000**.

### 4. Build for production
```bash
npm run build
```

### 5. Run tests (if any)
```bash
npm test
```

---

## 📄 Folder Structure
```
property-rental-system-frontend/
├── .eslintcache
├── .gitignore
├── package-lock.json
├── package.json
├── public/
│   ├── assets/
│   │   └── images/
│   │       ├── curve.svg
│   │       ├── getStarted.png
│   │       ├── home.jpg
│   │       ├── img1.jpg
│   │       ├── img2.jpg
│   │       ├── img3.jpg
│   │       ├── logo.gif
│   │       ├── logo.png
│   │       ├── messImg1.jpeg
│   │       ├── messImg2.jpeg
│   │       ├── messImg3.jpeg
│   │       └── messImg4.jpg
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
├── README.md
└── src/
    ├── App.css
    ├── App.js
    ├── App.test.js
    ├── authentication/
    │   └── axios.js
    ├── comp/
    │   ├── Home.js
    │   └── modules/
    │       ├── theme.js
    │       └── withRoot.js
    ├── components/
    │   ├── accounts/
    │   │   ├── LoginComponent.js
    │   │   ├── LoginPageComponent.js
    │   │   └── RegistrationComponent.js
    │   ├── BackdropComponent.js
    │   ├── blog/
    │   │   ├── BlogDetails.js
    │   │   └── BlogList.js
    │   ├── ContactComponent.js
    │   ├── FooterComponent.js
    │   ├── HeaderComponent.js
    │   ├── home/
    │   │   ├── AboutUsDiv.js
    │   │   ├── BlogsDiv.js
    │   │   ├── CreateAdDiv.js
    │   │   ├── Info.js
    │   │   ├── SliderDiv.js
    │   │   └── WhyChooseUsDiv.js
    │   ├── HomeComponent.js
    │   ├── MainComponent.js
    │   ├── mess/
    │   │   ├── CreateMess.js
    │   │   ├── CreateMessForm.js
    │   │   ├── CreateMessForm1.js
    │   │   ├── MessAddressForm.js
    │   │   ├── MessAmenitiesForm.js
    │   │   ├── MessDetailsForm.js
    │   │   ├── MessImagesForm.js
    │   │   ├── MessListComponent.js
    │   │   ├── MessRoomForm.js
    │   │   └── MyMessList.js
    │   ├── SearchbarComponent.js
    │   ├── SidebarComponent.js
    │   └── SnackbarComponent.js
    ├── index.css
    ├── index.js
    ├── logo.svg
    ├── redux/
    │   ├── blog/
    │   │   ├── ActionCreator.js
    │   │   └── blog.js
    │   ├── configureStore.js
    │   ├── forms.js
    │   ├── mess/
    │   │   ├── ActionCreators.js
    │   │   └── mess.js
    │   └── reducer.js
    ├── reportWebVitals.js
    ├── setupTests.js
    └── Sidebar.css

```

---

## 🤝 Contributing
Contributions are welcome!  
If you'd like to contribute, please fork the repository and create a pull request.  
For significant changes, open an issue first to discuss what you intend to work on.

---

## 📄 License
This project is licensed under the **MIT License**.

