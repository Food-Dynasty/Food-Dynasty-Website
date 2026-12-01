# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Shoppers from Staten Island and nearby neighborhoods, most of them on a phone. They check the weekly sales, store hours and directions, or plan a party or holiday meal.
- Catering customers order trays, holiday dinners and platters online for pickup or delivery. Staff call each one back to confirm and take a 50% deposit.
- The store team, who update the weekly ad and holiday menus from the separate FD Orders staff app.

## Product Purpose

This is the public website of Food Dynasty Supermarket, an independent grocery store at 1071 Bay St, Staten Island, NY 10305, phone 718-816-1100. The store was formerly Top Tomato. The site's jobs:
- Bring people into the store with the weekly ad and homepage deals.
- Show departments and the hot buffet.
- Take catering orders and grocery delivery requests online.

Success means more catering orders and more store visits, without extra phone work for staff.

## Positioning

It's a neighborhood store whose site shows the real store: the real building, the real weekly ad and its real prices. Holiday dinners and catering are a big part of the business. Customers can order them online with their exact side choices, and the order goes straight to the staff app.

## Operating Context

- Static HTML/CSS/vanilla JS, mobile-first, hosted on Cloudflare Workers (static assets) at fooddynastymarket.com. It deploys automatically when changes are pushed to GitHub (Food-Dynasty/Food-Dynasty-Website).
- Data lives in Supabase:
  - Staff upload flyers, the weekly ad and holiday menus to the `flyers` table.
  - Online orders go through insert-only RPCs.
- The catering menu data in `js/catering-menu.js` is shared word for word with the staff app. Seasonal categories show only during their window.
- The homepage holiday section is themed per holiday (thanksgiving, christmas, easter, summer). It turns on when staff upload a featured holiday flyer.
- Cache-busting `?v=YYYYMMDD[letter]` query strings on assets.

## Capabilities and Constraints

- Catering: pickup at 1071 Bay St, or delivery for $15. Order at least 3 days ahead. 50% deposit. Not confirmed until staff call.
- Free local grocery delivery on orders of $50 or more. 10% senior discount: all day Wednesday, and 7 AM–12 PM other days. 10% off for essential workers every day.
- Hours: Mon–Sat 7 AM–9 PM, Sun 7 AM–8 PM.
- Payments: cash, cards, Apple Pay, EBT/SNAP, WIC, OTC cards.
- The store no longer uses Key Food's weekly ad or coupons. Do not link keyfood.com.
- Valpak mail coupons ($5 off $50, $10 off $100) are mail-only. Do not show them on the site.
- Holiday 2026 season (Dec 1 – Jan 1):
  - **Christmas Dinner:** $299 + tax feeds 8–10 (half trays); $359 + tax feeds 12–15 (full trays). Customers choose 1 each of:
    - Appetizer: Caprese Platter, Baked Clams, Fried Calamari
    - Pasta: Baked Lasagna (Meat or Cheese), Baked Ziti, Penne Vodka, Stuffed Shells
    - Entree: Chicken Francese, Roasted Beef Eye Round, 18–20 lb Whole Turkey or Sliced Turkey Breast w/ Gravy, Baked Virginia Ham, Roasted Loin of Pork
    - Vegetable: Mixed Grilled Vegetables, Steamed Vegetables, String Bean, Broccoli Oreganata
    - Potato: Seasoned Potato Wedges, Rosemary Roasted Potatoes, Mashed Potatoes with choice of topping (Caramelized Onion or Cheddar)

    Also includes dinner rolls, tossed salad with balsamic dressing, prosciutto bread, cookie tray and soda.
  - **New Year's packages:**
    - #1 $129.99: 3 ft hero, half tray of baked ziti, 2 bags of chips, 2 bottles of soda.
    - #2 $229.99: 4 ft hero, half tray of baked ziti, small quesadilla platter or small mini fried food platter, 3 bags of chips, 3 bottles of soda.
    - #3 $399: 6 ft hero, full tray of baked ziti, large quesadilla platter or large fried food platter, spinach dip, 4 bags of chips, 4 bottles of soda.
  - **Holiday fruit platters:** freshly prepared in-store. Small $35 serves 12–16, Medium $45 serves 20–24, Large $60 serves 28–32.

## Brand Commitments

- Name: Food Dynasty Supermarket. Crown logo with "Food Dynasty" script.
- Store colors: yellow (#ffd100) and black.
- Voice: warm, plain, neighborhood. Short sentences, no hype.
- Real store photo: the brick building with flags.

## Evidence on Hand

- Real store and department photos in `images/`.
- Printed holiday ads:
  - Valpak Christmas/NYE proof: `../showArtistDirectAdPDF.pdf`
  - Thanksgiving menu flyer
  - AI-styled fruit platter flyer, from the user
- No customer testimonials or reviews on hand. Do not invent any.

## Product Principles

1. Real prices and real store facts only. Old or invented prices are worse than none.
2. Phone first. Most visitors are on a phone in the neighborhood.
3. Staff update content without touching code. Seasonal content turns on and off by date.
4. Every online order must be complete enough for staff to fulfill it without guessing. Required choices are enforced.

## Accessibility & Inclusion

Many shoppers are older or use EBT/WIC. Keep text readable and contrast high. Motion stays gentle and respects "reduce motion". Plain English.
