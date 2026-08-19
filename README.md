# Shoe Cart - Expo React Native Assessment

## Overview

A functional Shoe Cart application built with Expo and React Native.

The assessment asks for:
- Separate Admin and end-user functionality
- Admin add/edit shoe information such as brand, sizes and cost
- Optional shoe image
- Local data persistence
- Cart add/remove and buy flow
- Orders displayed in a table
- Functional components
- Responsive UI
- Unit tests
- README and improvement notes
- Public GitHub repository and functionality recording

## Tech Stack

- Expo
- React Native
- React Navigation
- Redux Toolkit
- Redux Persist
- AsyncStorage
- React Native Paper
- Expo Image Picker
- Jest
- React Native Testing Library

## Run the project

Requirements:
- Node.js LTS
- Android Studio / Android emulator, or a physical Android device
- Expo CLI through `npx`

Install:

```bash
npm install
```

Start:

```bash
npx expo start
```

Android:

```bash
npx expo start --android
```

Web:

```bash
npx expo start --web
```

Run tests:

```bash
npm test
```

Coverage:

```bash
npm run test:ci
```

## App flow

### User

1. Choose User on login.
2. Browse available shoes.
3. Open shoe details.
4. Select a size.
5. Add to cart.
6. Remove items if required.
7. Buy the cart.
8. View the generated order in Orders.

### Admin

1. Choose Admin on login.
2. Add a shoe.
3. Enter brand, price and available sizes.
4. Optionally select an image.
5. Edit existing shoes.
6. Delete shoes.
7. View all orders.

## Data persistence

There is no backend because the assessment explicitly says APIs are not required. Redux Persist stores the application state through AsyncStorage.

Persisted state includes:
- Authentication/demo user
- Shoes
- Cart
- Orders

## Design decisions

- Functional React components are used throughout.
- Redux Toolkit keeps business state predictable.
- Redux Persist provides local persistence.
- React Native Paper provides reusable UI components.
- FlatList is used for product rendering instead of manually rendering large lists.
- The orders table uses a horizontal ScrollView so it remains usable on smaller screens.
- Validation is included on the Admin shoe form.
- The image feature uses Expo Image Picker.
- Reducer-level tests cover core cart and shoe CRUD behavior.

## Demo authentication

This is intentionally a local demo because there is no authentication API requirement.

Use:
- User -> customer flow
- Admin -> administration flow

## GitHub submission

Create a public repository and push the project:

```bash
git init
git add .
git commit -m "Initial Shoe Cart assessment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shoe-cart-expo.git
git push -u origin main
```

Then share the public GitHub repository URL with the reviewer.

## Recording

Record a short walkthrough showing:

1. Admin login
2. Add shoe
3. Edit shoe
4. User login
5. Browse shoe
6. Select size
7. Add to cart
8. Remove/add items
9. Buy
10. Orders table
11. Reload/restart app to demonstrate local persistence
