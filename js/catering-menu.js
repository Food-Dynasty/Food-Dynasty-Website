/**
 * Catering menu data shared by the website order page and the FD Orders app.
 * Items use category sizes ([label, price]), their own sizes, per-unit pricing,
 * or required choices (Thanksgiving dinners). Keep both copies identical.
 */
function platter(name, small, large) {
  return { name: name, sizes: [["Small", small], ["Large", large]] };
}

function thanksgivingDate(year) {
  const nov1 = new Date(year, 10, 1);                  // months count from 0: 10 = November
  const firstThursday = 1 + ((4 - nov1.getDay() + 7) % 7);
  return new Date(year, 10, firstThursday + 21);      // + 3 weeks = 4th Thursday
}

function categoryInSeason(category, today) {
  if (category.season !== "thanksgiving") return true;
  const day = today || new Date();
  const lastOrderDay = thanksgivingDate(day.getFullYear());
  lastOrderDay.setDate(lastOrderDay.getDate() - 3);
  return day >= new Date(day.getFullYear(), 10, 1) && day <= new Date(lastOrderDay.getFullYear(), lastOrderDay.getMonth(), lastOrderDay.getDate(), 23, 59);
}

const TG_STUFFING = ["Traditional Vegetable", "Sausage Stuffing", "Cranberry & Vegetables"];
const TG_PASTA = ["Baked Ziti", "Penne Vodka", "Penne Alfredo", "Mac & Cheese"];
const TG_VEGETABLE = ["Broccoli Oreganata", "Stuffed Mushrooms", "String Beans", "Grilled Vegetables"];
// The printed ad lists Rosemary only for the half-tray dinner
const TG_POTATO_FULL = ["Mashed Potato", "Roasted Potatoes", "Potato Seasoned Wedges", "Candied Yams",
                        "Buttery Mashed", "Garlic Mashed", "Caramelized Onion", "Sweet Potato"];
const TG_POTATO_HALF = TG_POTATO_FULL.concat(["Rosemary Potatoes"]);
// Pie flavors from the store, most popular first
const TG_PIE = ["Pumpkin Pie", "Apple Pie", "Pecan Pie", "Apple Crumb Pie", "Cherry Pie",
                "Pumpkin Spice Pie", "Blueberry Pie", "Cranberry Pie"];

// One entry per dropdown: a "Pie" choice with count 2 becomes "Pie 1" and "Pie 2"
function choiceSlots(item) {
  const slots = [];
  (item.choices || []).forEach(function (choice) {
    const count = choice.count || 1;
    for (let i = 1; i <= count; i++) {
      slots.push({ label: count > 1 ? choice.name + " " + i : choice.name, options: choice.options });
    }
  });
  return slots;
}

function choicesText(item, picks) {
  return choiceSlots(item).map(function (slot, i) {
    return slot.label + ": " + ((picks || [])[i] || "?");
  }).join(" · ");
}

// True when every dropdown has a valid pick (protects against old or edited data)
function choicesComplete(item, picks) {
  return choiceSlots(item).every(function (slot, i) {
    return picks && slot.options.indexOf(picks[i]) >= 0;
  });
}

const CATERING_MENU = [
  {
    id: "thanksgiving",
    name: "Thanksgiving Dinner Specials",
    season: "thanksgiving",
    note: "Plus tax. Pick your stuffing, pasta, vegetable, potato and pie for each dinner.",
    items: [
      { name: "Thanksgiving Dinner for 8–10", sizes: [["12–14 lb turkey, half trays", 299]],
        hint: "Cooked turkey with half trays of stuffing, pasta, vegetable and potato. Includes turkey gravy, cranberry sauce, dinner rolls and 1 pie.",
        choices: [
          { name: "Stuffing", options: TG_STUFFING },
          { name: "Pasta", options: TG_PASTA },
          { name: "Vegetable", options: TG_VEGETABLE },
          { name: "Potato", options: TG_POTATO_HALF },
          { name: "Pie", options: TG_PIE }
        ] },
      { name: "Thanksgiving Dinner for 15–20", sizes: [["18–20 lb turkey, full trays", 399]],
        hint: "Cooked turkey with full trays of stuffing, pasta, vegetable and potato. Includes prosciutto bread, turkey gravy, cranberry sauce, dinner rolls and 2 pies.",
        choices: [
          { name: "Stuffing", options: TG_STUFFING },
          { name: "Pasta", options: TG_PASTA },
          { name: "Vegetable", options: TG_VEGETABLE },
          { name: "Potato", options: TG_POTATO_FULL },
          { name: "Pie", count: 2, options: TG_PIE }
        ] }
    ]
  },
  {
    id: "packages",
    name: "Buffet Packages",
    note: "Priced per person, plus tax. Minimum 20 people.",
    items: [
      { name: "Hot Buffet", unit: "person", price: 15, min: 20,
        hint: "Choose 1 pasta, 3 entrées and 1 eggplant dish. Write your picks in the notes." },
      { name: "Deluxe Hot Buffet", unit: "person", price: 17, min: 20,
        hint: "Choose 2 pastas, 1 side, 3 entrées and 1 eggplant dish. Write your picks in the notes." },
      { name: "Cold Buffet", unit: "person", price: 11.99, min: 20,
        hint: "Choose 4 meats and 2 cheeses. Includes rolls, breads, salads and condiments." },
      { name: "Breakfast Buffet", unit: "person", price: 14, min: 20,
        hint: "Choose 1 of home fries/bacon/sausage and 2 of French toast/pancakes/eggs/wraps." },
      { name: "Continental Breakfast", unit: "person", price: 10, min: 20,
        hint: "Muffins, danishes, bagels, croissants, fruit, coffee, tea and orange juice." }
    ]
  },
  {
    id: "heroes",
    name: "Giant Heroes",
    sizes: [["3 ft", 75], ["4 ft", 100], ["5 ft", 125], ["6 ft", 140]],
    items: [
      "Grilled Chicken Hero",
      "American Hero",
      "Italian Hero",
      "Chicken Cutlet Hero",
      "Vegetarian Delight Hero",
      "Eggplant Hero",
      { name: "Build Your Own Hero", unit: "foot", price: 29.99, min: 3,
        hint: "Priced per foot. Write your fillings in the notes. Prosciutto not included." }
    ]
  },
  {
    id: "hot-platters",
    name: "Hot Platters",
    items: [
      platter("Chicken Wings", 60, 100),
      platter("Boneless Wings", 60, 100),
      platter("Hot Antipasto", 70, 100),
      platter("Deluxe Hot Antipasto", 80, 120),
      platter("Mini Fried Finger Foods", 60, 90),
      platter("Mini Quesadillas", 60, 90),
      platter("Pigs in a Blanket", 60, 80),
      platter("Stuffed Mushrooms", 50, 80),
      platter("Mini Sliders", 60, 100)
    ]
  },
  {
    id: "cold-platters",
    name: "Cold Platters",
    items: [
      platter("Grilled Vegetables", 60, 80),
      platter("Cold Antipasto", 70, 100),
      platter("Premium Antipasto", 80, 120),
      platter("Fresh Vegetables & Dip", 50, 70),
      platter("Caprese", 60, 90),
      platter("Finger Sandwiches", 60, 100),
      platter("Assorted Wraps", 70, 100),
      platter("International Cheese", 60, 90),
      { name: "Fresh Fruit Platter",
        sizes: [["Small, serves 12–16", 35], ["Medium, serves 20–24", 45], ["Large, serves 28–32", 60]],
        hint: "Fresh-cut seasonal fruit and berries, prepared in the store." },
      platter("Shrimp Cocktail", 80, 120),
      platter("Artisan Sandwiches", 80, 110),
      platter("Cold Cut Platter", 70, 100),
      platter("Panini Platter", 70, 120),
      { name: "Guacamole & Tortilla Chips", sizes: [["One size", 40]] },
      { name: "Spinach & Artichoke Dip", sizes: [["One size", 40]] }
    ]
  },
  {
    id: "pasta",
    name: "Pasta",
    sizes: [["Half tray", 50], ["Full tray", 80]],
    items: [
      "Linguine & Clams", "Stuffed Shells", "Baked Ziti", "Meat Lasagna", "Cheese Lasagna",
      "Rigatoni alla Vodka", "Penne alla Vodka", "Rigatoni di Pomodoro", "Pasta Primavera",
      "Bowtie Pasta", "Penne with Broccoli Rabe", "Penne with Broccoli",
      "Penne with Wild Mushrooms", "Rigatoni Bolognese", "Rigatoni Confetti",
      "Cavatelli with Broccoli", "Tricolor Tortellini", "Ravioli Marinara", "Orecchiette",
      "Linguine with Garlic & Oil", "Four-Cheese Baked Mac & Cheese"
    ]
  },
  {
    id: "eggplant",
    name: "Eggplant",
    sizes: [["Half tray", 50], ["Full tray", 70]],
    items: [
      "Eggplant Parmigiana", "Eggplant Rollatini", "Eggplant Rolled with Spinach",
      "Eggplant with White Sauce"
    ]
  },
  {
    id: "chicken",
    name: "Chicken",
    sizes: [["Half tray", 70], ["Full tray", 100]],
    items: [
      "Chicken Fingers", "Chicken Cutlet Parmesan", "Chicken Francaise", "Chicken Marsala",
      "Chicken Rollatini", "Chicken Oreganato", "Chicken & Broccoli", "Stuffed Chicken Breast",
      "Chicken Cordon Bleu", "Chicken Sorrentino", "Chicken Teriyaki",
      "Grilled Chicken & Vegetables", "Chicken & Artichokes", "Chicken Bianco",
      "Chicken Arrabiata", "Sesame Chicken", "Bacon-Wrapped Chicken",
      "Stuffed Chicken in Fig Sauce", "Chicken Cacciatore"
    ]
  },
  {
    id: "beef",
    name: "Beef",
    sizes: [["Half tray", 70], ["Full tray", 100]],
    items: [
      "Pepper Steak", "Meatballs in Sauce", "Roast Beef with Mushroom Gravy", "Beef Teriyaki",
      "Beef & Broccoli", "Beef Rollatini",
      { name: "Braised Short Ribs", sizes: [["Half tray", 80], ["Full tray", 110]] },
      { name: "Beef Medallions", sizes: [["Half tray", 90], ["Full tray", 160]] },
      { name: "Grilled Skirt Steak", sizes: [["Half tray", 100], ["Full tray", 180]] }
    ]
  },
  {
    id: "pork",
    name: "Pork",
    sizes: [["Half tray", 70], ["Full tray", 100]],
    items: [
      "Sausage & Peppers", "Sausage & Broccoli Rabe", "Baked Virginia Ham", "Stuffed Loin of Pork",
      "Pork Rollatini", "Hawaiian Roast Pork", "Pork & Mushrooms", "BBQ Ribs",
      "Boneless Pork Chops", "Pork Cutlet Parmesan", "Pork Filet Marsala"
    ]
  },
  {
    id: "seafood",
    name: "Seafood",
    note: "Lobster Fra Diavolo is market price: ask for it in the notes and we'll call you with a price.",
    sizes: [["Half tray", 80], ["Full tray", 120]],
    items: [
      "Calamari Marinara", "Fried Calamari", "Sweet & Sour Calamari", "Zuppa di Mussels",
      "Shrimp in Butter Sauce", "Shrimp Parmesan", "Panko-Crusted Shrimp", "Stuffed Fillet of Sole",
      "Spicy Tomato Glazed Salmon", "Tilapia & Broccoli Rabe", "Beer-Battered Fried Tilapia"
    ]
  },
  {
    id: "gluten-free",
    name: "Gluten-Free",
    items: [
      { name: "GF Penne alla Vodka", sizes: [["Half tray", 60], ["Full tray", 90]] },
      { name: "GF Rigatoni di Pomodoro", sizes: [["Half tray", 60], ["Full tray", 90]] },
      { name: "GF Chicken Francaise", sizes: [["Half tray", 80], ["Full tray", 110]] },
      { name: "GF Chicken Cutlet Parmigiana", sizes: [["Half tray", 80], ["Full tray", 110]] },
      { name: "GF Grilled Chicken", sizes: [["Half tray", 80], ["Full tray", 110]] },
      { name: "GF Eggplant Parmigiana", sizes: [["Half tray", 60], ["Full tray", 90]] },
      { name: "GF Sausage & Peppers", sizes: [["Half tray", 80], ["Full tray", 110]] },
      { name: "GF Pepper Steak", sizes: [["Half tray", 80], ["Full tray", 100]] },
      { name: "GF Grilled Skirt Steak", sizes: [["Half tray", 100], ["Full tray", 180]] },
      { name: "GF String Bean Almondine", sizes: [["Half tray", 60], ["Full tray", 90]] },
      { name: "GF Broccoli Rabe", sizes: [["Half tray", 60], ["Full tray", 90]] }
    ]
  },
  {
    id: "sides",
    name: "Side Dishes",
    sizes: [["Half tray", 50], ["Full tray", 80]],
    items: [
      "Broccoli Oreganato", "Broccoli with Garlic & Oil", "Broccoli Rabe",
      "Baby Carrots in Butter Sauce", "String Bean Almondine", "Sautéed Spinach",
      "Sautéed Peas & Mushrooms", "Wild Mushrooms", "Whipped Potatoes", "Roasted Potatoes",
      "Mashed Sweet Potatoes", "Roasted Vegetables", "Pearl Couscous",
      { name: "Mini Rice Balls / Prosciutto Balls / Croquettes",
        hint: "Mix & match: write your choice in the notes." }
    ]
  },
  {
    id: "breakfast",
    name: "Breakfast Trays",
    items: [
      { name: "Breakfast Bar", sizes: [["One size", 50]],
        hint: "Yogurt, granola, berries, almonds and chocolate chips." },
      { name: "Breakfast Basket", sizes: [["One size", 60]],
        hint: "Muffins, croissants and crumb cake danishes." }
    ]
  },
  {
    id: "salads",
    name: "Salads",
    note: "Dressing served on the side.",
    sizes: [["Small bowl", 40], ["Large bowl", 70]],
    items: [
      "Tossed Salad", "Caesar Salad", "Arugula & Orange Salad", "House Special Salad",
      "Waldorf Salad", "Chef Salad", "Arugula, Pear & Fig Salad", "Mediterranean Salad",
      "Mediterranean Pasta Salad", "Cavatelli Pesto Salad", "Gentleman's Bowtie",
      "Tri-Color Tortellini Salad", "Farfalle with Prosciutto & Basil", "Southwest Bowtie Salad"
    ]
  },
  {
    id: "kids",
    name: "Kids Corner",
    sizes: [["Half tray", 40], ["Full tray", 70]],
    items: ["Chicken Fingers (Kids)", "Mac & Cheese", "French Fries", "Spaghetti & Meatballs", "Mozzarella Sticks"]
  },
  {
    id: "bakery",
    name: "Bakery",
    items: [
      platter("Brownie & Cannoli Platter", 70, 100),
      platter("Cookie Tray", 70, 90),
      platter("Assorted Mini Pastries", 80, 100)
    ]
  }
];
