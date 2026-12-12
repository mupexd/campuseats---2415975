# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Answer: Building a UI imperatively requires the programmer to edit the UI in a sequential step whereas building the UI declaratively requires the programmer to explain and describe the UI based on the current data.

2. Why must a component name start with a capital letter?

Answer: React component names must start with a capital letter because React and JSX compilers can distinguish custom components from built-in HTML elements.

3. What does a fragment <>...</> do, and why not just use a <div>?

Answer: The React fragment allows the programmer to group multiple child  elements in JSX without adding an extra DOM node to thhe final HTML.

4. Name one benefit of splitting the UI into small components.

Answer: One benefit of splitting the UI into the small components is to provide convenient maintainability. It enables the programmer to update or fix one specific part of the interface in one place without breaking or disturbing another parts.


# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

- After the items has already been selected, the required name, mahallah and pickup time has been filled...the button 'Place order' will be clicked.
- The CheckoutForm inside CartPage.jsx will calls onPlaceOrder(details).
- Since onPlaceOrder is connected to handlePlaceOrder inside CartPage.jsx, this function runs the async func handlePlaceorder(details) {...}
- Inside the async func, the fucn placeOrders() has been called to save the order information to the Firestore.
- After Firestore successfully saved the order details, the function clearCart() is called to clear and reset the shopping cart to empty
    so that the user doesn't accidentally submit the same order.
- After that, the app will navigate the user to the order page that currently use useMyOrders() hook. 
- This hook basically uses the firestore onSnapshot() listener to detect changes inside the Firestore. 
- When a new order is updated, the order will be updated on the order page using setOrders().
- The setOrders() doesn't need to be called directly because it is now handled and managed by useMyoders() hook.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

- orders need to be accessed by across different vendors. 
- Each order has the student's UID which allows the application to retrieve only the orders belonging to the currently logged-in student using a Firestore query.
- Retrieving the student's order without without depending on individual vendor documents will be more convenient.
- Both IDs and the actual names and prices are stored to preserve the order details at the time the user made the purchase. 

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

- The data is stored in the Firestore path vendors/{vendorId}/menu/{itemId}, under each vendor's menu subcollection.
- The feature uses fields such as special, available, specialPrice and price to identify special items and display their discounted prices.
- Inside the SpecialsSection.jsx, the subscribeToMenu(vendor.id, ...) is used to subscribe to eaach vendor's menu.
- The actual Firestore collection is accessed inside the subscribeToMenu() function in vendors.js using collection(db, 'vendors', vendorId, 'menu').
- After receiving the menu data, the application filters the items using .filter() to display only items where special and available are both true.

# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

I chose the menu rule:

```javascript
match /menu/{itemId} {
    allow read: if true;
    allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```

- The `match /menu/{itemId}` statement means that the rule applies to individual menu documents under a vendor. The `allow read: if true` statement allows everyone to read menu information, including students and guests.
- The `allow write` statement controls who can create, update or delete menu documents. The `isAdmin()` condition allows administrators to perform these operations. The `signedIn()` condition checks whether the user is authenticated, while `vendorOwner(vendorId) == request.auth.uid` checks whether the authenticated user's UID matches the vendor's owner UID.
- If the user is neither an admin nor the owner of that vendor, the write operation will be denied.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

- Users: Users can read their own documents, while administrators can read all user documents. Users can create their own accounts with the student role and update their own information without changing their role. Administrators can create, update and delete user documents.
- Vendors: Everyone can read approved vendors. Vendor owners and administrators can also read vendor documents. Signed-in users can apply to become vendors. Vendor owners can update their own vendor information without changing the owner UID or approval status. Administrators can create, update and delete vendor documents.
- Menu: Everyone can read menu documents, but only the vendor owner or administrator can create, update or delete menu items.
- Orders: Students can read their own orders, while vendor owners can read orders belonging to their shops. Administrators can also read orders. Students can create their own orders, update the pickup time while the order is still Received, and delete their own orders while the status is Received. Vendor owners can update the order status.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

- Hiding vendor buttons in React is not enough because it only controls what users can see and interact with on the frontend. A student could still try to modify the data using browser developer tools or send a direct request to Firestore.
- Firestore Security Rules provide the actual protection because Firebase checks every request against the published rules before allowing access to the database. For example, when a student tries to change a menu price, Firestore checks whether the student is an administrator or the owner of that vendor. Since the student does not meet either condition, Firestore denies the request.

## Week 8 Reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

- Firstly, the checkout validation test checks whether the form correctly identifies missing or invalid information, such as an invalid pickup time. 
- It would catch a bug where users could submit incomplete or incorrect checkout details. 

- Second, the MenuItemCard test checks whether an unavailable menu item displays a disabled "Sold out" button. 
- It would catch a bug that allows customers to add unavailable items to their cart. 

- Third, the ProtectedRoute test checks whether users are redirected or allowed to access protected pages based on their authentication status. 
- It would catch a bug that allows unauthenticated users to access restricted pages. 

- Lastly, I added tests for my Daily Special countdown to check its formatting and whether it updates correctly every second.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

- The CampusEats application is deployed using Firebase Hosting. 
- First, the firebase.json file is configured by setting the public directory to dist, which is the build output generated by Vite.
- Then, the deployment script in package.json is added to run the build process before deploying the application. 
- After that, npm run deploy is run to build and deploy the application to Firebase Hosting. 
- One problem I encountered was accidentally setting the public directory as dist; instead of dist, which created an incorrect folder.
- I corrected the directory name in firebase.json, deleted the unnecessary folder and deployed the application again.

Live URL: https://campuseats-2415975.web.app

3. One decision from Weeks 5–8 you would make differently now, and why.

- One decision I would make differently is planning my Firestore data structure and security rules together when implementing the ordering feature.
- Initially, I encountered permission errors because some of the information required by my security rules was not included in the order documents. 
- For example, I needed to include vendorOwnerUid so that the rules could identify the vendor who owns an order. If I had planned these requirements earlier, I could have avoided some of the errors and spent less time debugging. 
- This experience taught me that database structure and security rules should be considered together rather than implemented separately.