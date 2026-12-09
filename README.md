 
# FamNeeds – Online Grocery Shopping Application

FamNeeds is a full-stack online grocery shopping application developed using ASP.NET Core Web API, React, and SQL Server.

The application allows customers to browse grocery products, manage shopping carts, maintain delivery addresses, place orders, and process payments.

## Technologies Used

### Backend
- C#
- ASP.NET Core Web API (.NET 10)
- Entity Framework Core
- SQL Server
- JWT Authentication
- BCrypt Password Hashing
- REST API

### Frontend
- React 19
- Vite
- JavaScript
- React Router DOM
- Axios
- Bootstrap 5
- React Icons

### Database
- Microsoft SQL Server
- Entity Framework Core Code First
- SQL Server Management Studio (SSMS)

## Main Features

### Authentication
- Customer registration
- Customer login
- JWT-based authentication
- Password hashing
- Role-based authorization

### Product Management
- View all products
- View product details
- Browse products by category
- Search products
- Featured products
- Latest products
- Product image management
- Product stock management

### Shopping Cart
- Add products to cart
- View cart items
- Update product quantities
- Remove cart items
- Clear shopping cart
- Calculate cart subtotal

### Address Management
- Add delivery addresses
- Update addresses
- Delete addresses
- Set default delivery address
- View customer addresses

### Order Management
- Place orders
- View order history
- View order details
- Cancel orders
- Manage product stock during ordering

### Payment Management
- Process payments
- Support Cash on Delivery (COD)
- View payment details
- Track payment status

### User Interface
- React single-page application
- Responsive Bootstrap design
- Product cards
- Product details pages
- Shopping cart
- Checkout
- Order history
- Customer profile

## Project Architecture

```text
FamNeeds/
│
├── FamNeeds.API/
│   ├── Controllers/
│   ├── Models/
│   ├── DTOs/
│   ├── Services/
│   ├── Repositories/
│   ├── Data/
│   ├── Migrations/
│   ├── wwwroot/
│   │   └── Images/
│   │       └── Products/
│   ├── Program.cs
│   └── appsettings.json
│
└── FamNeeds.Client/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── routes/
    │   ├── services/
    │   ├── api/
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

*Note: Adjust the folder names above to match your actual solution.*

## Requirements

Install the following software:

- .NET 10 SDK
- Visual Studio 2026
- SQL Server Developer Edition
- SQL Server Management Studio
- Node.js and npm
- Git
- GitHub account

## Backend Setup

1. Clone the repository.

2. Open the backend project in Visual Studio.

3. Configure the SQL Server connection string in your local configuration.

4. Restore NuGet packages:

```bash
dotnet restore
```

5. Build the backend:

```bash
dotnet build
```

6. Apply Entity Framework Core migrations:

```bash
dotnet ef database update
```

7. Run the API:

```bash
dotnet run
```

Backend development URL:

```text
https://localhost:7104
```

API base URL:

```text
https://localhost:7104/api
```

## Frontend Setup

1. Open the frontend project folder.

2. Install dependencies:

```bash
npm install
```

3. Start the React development server:

```bash
npm run dev
```

Frontend development URL:

```text
http://localhost:5173
```

4. Create the production build:

```bash
npm run build
```

The production files will be generated inside the `dist` folder.

## Product Image Management

Product images are stored in the backend's static files directory.

```text
wwwroot/
└── Images/
    └── Products/
```

The database stores image paths in the ProductImages table.

Example:

```text
/Images/Products/apple.jpg
```

The API serves these images using ASP.NET Core static file middleware.

## Deployment

The application can be deployed using Windows IIS.

### Backend Deployment

1. Configure the production SQL Server connection string.
2. Configure JWT settings securely.
3. Configure production CORS origins.
4. Enable static file serving.
5. Publish the ASP.NET Core API:

```bash
dotnet publish -c Release -o ./publish
```

6. Create an IIS website pointing to the published backend folder.
7. Configure the application pool and hosting environment.
8. Ensure the IIS identity has permission to access the product image directory.
9. Verify the API and product image URLs.

### Frontend Deployment

1. Update the API base URL to the deployed backend URL.
2. Install dependencies:

```bash
npm install
```

3. Build the React application:

```bash
npm run build
```

4. Copy the generated `dist` folder contents to the frontend IIS website directory.
5. Configure IIS URL Rewrite fallback to `index.html` for React Router routes.
6. Configure HTTPS.

### Production Configuration

Before deployment, update:

- SQL Server connection string
- JWT secret key
- Frontend API base URL
- CORS allowed origins
- Image storage permissions
- HTTPS configuration

Never commit production passwords, connection strings, JWT secrets, or other credentials to GitHub.

## GitHub Repository

This project is maintained using Git and GitHub.

To clone the project:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

To install and run the project, follow the backend and frontend setup instructions above.

## Future Enhancements

- Online payment gateway integration
- Admin dashboard
- Wishlist functionality
- Product reviews and ratings
- Order tracking
- Email notifications
- Advanced product filtering
- Improved product image management

## Author

FamNeeds – Online Grocery Shopping Application

Developed as a full-stack web development project using ASP.NET Core Web API, React, and SQL Server.
