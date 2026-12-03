# dailio

**One-line pitch:**
A temporary product rental app that helps people find and rent items they need for a short period instead of buying them.

## 1. The person and the problem

**Person:**
A friend who needs a particular product or material temporarily.

**Pain:**
Finding someone nearby who has the required item available for rent, without having to purchase it.

## 2. When and where they use it

On campus or anywhere on their phone, when they need an item temporarily.

## 3. Features (most important first)

1. Search items by name and location.
2. Display owner details, contact information and item availability.
3. Calculate approximate rental cost based on the number of days.

## 4. The story of use

1. The person opens dailio on their phone.
2. They add items (with owner name, contact, location, availability, and daily cost) or search for an item by name and location.
3. They see the matching item, owner details, contact info, and availability.
4. They enter the borrow and return dates to see the rental cost.

## 5. What the app remembers

All saved item listings, owner details, contact information, location, availability, rental cost per day, and borrow/return records.

Real sample items:
- laptop
- scientific calculator
- sports equipment

## 6. Checks

**Check 1: Search items by name**
- Start: In an empty app, add "Calculator" with owner details, location, availability, and daily rental price ₹20.
- Do: Enter "Calculator" in the search bar and tap Search.
- See: The app displays the matching Calculator listing with its location, owner's details, availability, and daily rental price (₹20/day). If no matching item exists, it displays "No items found."

**Check 2: Add an item**
- Start: The app has no items listed.
- Do: Enter the item name "Calculator", owner name, location, availability ("Available"), and daily rental price ₹20, then tap Add Item.
- See: The app displays:
  - Item: Calculator
  - Owner: Entered owner name
  - Location: Entered location
  - Availability: Available
  - Rental price: ₹20/day

**Check 3: Calculate rental cost**
- Start: In an empty app, add "Calculator" with a rental price of ₹20 per day.
- Do: Select the calculator, enter a rental duration of 3 days, and tap Calculate Cost.
- See: The app displays:
  - Item: Calculator
  - Rental price: ₹20/day
  - Duration: 3 days
  - Total rental cost: ₹60

**Check 4: Empty item name**
- Start: The app has no items listed.
- Do: Leave the item name empty and tap Add Item.
- See: The app does not add the item, displays the error message "Item name is required.", and keeps the user on the Add Item screen.

## 7. Edge cases

- Empty item name: Do not add the item and display "Item name is required."
- Zero price or days: If daily rental price is ₹0, show "Rental price must be greater than zero." If number of days is 0, show "Rental duration must be at least 1 day."
- Letters in number fields: Reject letters in the price and number-of-days fields and display "Please enter a valid number."
- 100 items: All 100 items are saved and displayed, scrollable, and searchable without crashing or losing entries.

## 8. Look and feel

Simple. Trustworthy. Convenient.

## 9. Not doing

- No real online payments: Dailio will only record demo payment status, not transfer money.
- No account sharing: It will not connect borrowers and owners across different phones.
- No background alerts: It will not send notifications or alarms when the app is closed.

## 10. Later

- User accounts: Separate accounts for borrowers and item owners.
- Real-time sharing: Connect borrowers and owners through a common database.
- Online payments: Support UPI and other secure payment methods.
- Notifications: Reminders for item collection and return dates.
- Ratings and reviews: Allow users to review owners and rented items.
- Rental history: Display total rentals and previous borrowing records.
- Location maps: Show nearby available items on a map.
- Chat option: Allow borrowers and owners to communicate.
- Booking system: Allow users to request and confirm item rentals.
