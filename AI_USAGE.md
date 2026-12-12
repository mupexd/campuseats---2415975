 AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): ChatGPT
- What I asked for: Setting up my repository, connecting my campuseats folder to the repository,
and asking for commands to update the wrong name tag.
- What I kept, changed or rejected, and why: Onyly the git commands was asked, no changing or updating on the codes.
- One thing the AI got wrong and how i fixed it: In this case, nothing went wrong.

## Week 2
- Tool(s): None


## Week 3
- Tool(s): ChatGPT
- What I asked for: Fixing syntax errors and run-time errors
- What I kept, changed or rejected, and why: Some part of the codes provided by AI to fix the bugs didn't work so i had to reject the solution from the AI
- One thing the AI got wrong and how I fixed it: Referring the given slides and other materials provided inside ita'leem.

## Week 4
- Tool(s): Claude
- What I asked for: Guide me to understand custom hooks and react router and how to apply it inside the campuseats
- What I kept, changed or rejected, and why: I kept the useVendors and CartProvider. I changed the special prices and count down for different menus in json  file because the price is too low and the count down is too long. 
- One thing the AI got wrong and how I fixed it: The home page wasn’t obvious because it only appears as “Vendors” in the menu, so I didn’t know where it was until I asked.

## Week 5

- Tools(s): ChatGPT
- What i asked for: Fixing bugs on the personal feature (Special prices with countdown)
- What i kept, changed or rejected: I changed a few lines from the CartItem, MenuItemCard and CartProvider because the special price is not calculated for  items having special prices.
- One thing AI got wrong and how i fixed it: The initial solution from the AI still gave the incorrect result. The cart still calculated the total using the item's original price instead of its special price. I fixed this by modifying the addToCart() function in CartProvider to apply the special price when available. I also updated MenuItemCard and CartItem to ensure the correct prices were displayed. After testing, the special price was correctly reflected in the cart total.

## Week 6

- Tools(s): ChatGPT
- What i asked for: I asked him how to access the data now it is stored inside the Firestore.
- What i kept, rejected, or changed: I changed the suggested code provided by ChatGPT which modified a certain parts of the codes inside the SpecialsSection.jsx (my personal feature)
- One thing AI got wrong and how i fixed it: The initial code suggested by ChatGPT still did not work because it still accessed vendor.menu from the json file. Now that the menu data is now migrated to Firestore, i modified it by using subscribeToMenu() to retrieve the menu data from the Firestore. The feature is now working again.


## Week 7

- Tools(s): ChatGPT
- What i asked for: Changing layout for the vendor dashboard  to adapt my special feature
- What i kept, rejected, or changed: I changed the current css for cart-name so that my special feature can fit inside each menu list
- One thing AI got wrong and how i fixed it: The initial CSS suggestion did not arrange the menu item name and the Available checkbox properly. They appeared too far apart after I added the special ending time and button. I fixed this by changing the layout to flexbox and grouping the item name and Available checkbox together using a separate wrapper.