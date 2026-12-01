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



