const products = [{
    "id": "01K6EQZSZMFMS8PPV8RR3385WR",
    "name": "Electric Rice Cooker with Steamer",
    "price": 49.99,
    "category": "Kitchen",
    "stock": 68
}, {
    "id": "01K6EQZT11MSX9QTPCQDRVYNDZ",
    "name": "Travel Shoe Bags Set",
    "price": 15.99,
    "category": "Travel",
    "stock": 47
}, {
    "id": "01K6EQZT11VHSAVFW1EPS1PYMW",
    "name": "Portable USB-C Monitor",
    "price": 199.99,
    "category": "Electronics",
    "stock": 25
}, {
    "id": "01K6EQZT124Y01A315P63XTRV0",
    "name": "Honey Roasted Peanuts",
    "price": 3.19,
    "category": "Food - Snacks",
    "stock": 17
}, {
    "id": "01K6EQZT121KQA1ZD2CZX6ZS4K",
    "name": "Roasted Sweet Corn",
    "price": 1.99,
    "category": "Food - Frozen",
    "stock": 68
}, {
    "id": "01K6EQZT136XCTRD50D74C5069",
    "name": "Pet Grooming Brush",
    "price": 19.99,
    "category": "Pets",
    "stock": 68
}, {
    "id": "01K6EQZT1301858CQV6MNDJDSZ",
    "name": "Sweet and Sour Sauce",
    "price": 2.79,
    "category": "Food - Condiments",
    "stock": 3
}, {
    "id": "01K6EQZT14W6FH0D0MGJ8Q796W",
    "name": "Garlic Herb Grilled Chicken",
    "price": 8.99,
    "category": "Food - Frozen Foods",
    "stock": 23
}, {
    "id": "01K6EQZT155D9BZ1V184989KX9",
    "name": "Oversized Denim Shirt",
    "price": 49.99,
    "category": "Clothing - Shirts",
    "stock": 15
}, {
    "id": "01K6EQZT150B0GKSHTAWVD22EH",
    "name": "Plant Growing Kit",
    "price": 22.99,
    "category": "Garden",
    "stock": 58
}, {
    "id": "01K6EQZT163X8NEBNMT8VEB1AZ",
    "name": "Noise-Canceling Earbuds",
    "price": 79.99,
    "category": "Audio",
    "stock": 50
}, {
    "id": "01K6EQZT16Z6NVRZBB87NXA9R4",
    "name": "Survival Gear Kit",
    "price": 59.99,
    "category": "Outdoor",
    "stock": 67
}, {
    "id": "01K6EQZT177KMDWES20D0GEAJZ",
    "name": "Insulated Cooler",
    "price": 39.99,
    "category": "Outdoor",
    "stock": 77
}, {
    "id": "01K6EQZT17S5XQ1VM21B5KFC9N",
    "name": "Mint Chocolate Chip Ice Cream",
    "price": 4.99,
    "category": "Food - Frozen Desserts",
    "stock": 90
}, {
    "id": "01K6EQZT18PDT5EP42XNGWA77M",
    "name": "Eco-Friendly Yoga Mat",
    "price": 39.99,
    "category": "Fitness",
    "stock": 17
}, {
    "id": "01K6EQZT19820Q4H14TQ4WHFHN",
    "name": "Pleated Midi Dress",
    "price": 79.99,
    "category": "Clothing - Dresses",
    "stock": 78
}, {
    "id": "01K6EQZT19PMGS3TE0WJCYKNQQ",
    "name": "Caramel Sauce",
    "price": 3.49,
    "category": "Food - Condiments",
    "stock": 32
}, {
    "id": "01K6EQZT1A8N9TNTTCFV8NR05C",
    "name": "Compact Electric Kettle",
    "price": 29.99,
    "category": "Kitchen",
    "stock": 87
}, {
    "id": "01K6EQZT1AE9HK3JD8KQ148GX6",
    "name": "Laptop Sleeve",
    "price": 24.99,
    "category": "Accessories",
    "stock": 86
}, {
    "id": "01K6EQZT1BJ83MGXEYRCVJM5K3",
    "name": "Almond Joy Snack Bars",
    "price": 2.99,
    "category": "Food - Snacks",
    "stock": 26
}, {
    "id": "01K6EQZT1B947D5W1SSB145N5Q",
    "name": "Athletic Jogging Jacket",
    "price": 49.99,
    "category": "Clothing - Outerwear",
    "stock": 75
}, {
    "id": "01K6EQZT1CXN71E1793PNGYABP",
    "name": "Fitness Tracker",
    "price": 49.99,
    "category": "Fitness",
    "stock": 50
}, {
    "id": "01K6EQZT1CA3E3CAQHY6SK7F0N",
    "name": "Banana Nut Muffins",
    "price": 4.49,
    "category": "Food - Bakery",
    "stock": 80
}, {
    "id": "01K6EQZT1DK4RGBQH1E5VSEV5P",
    "name": "Lightweight Travel Backpack",
    "price": 39.99,
    "category": "Travel",
    "stock": 68
}, {
    "id": "01K6EQZT1DT6DSVRXM94YYMKND",
    "name": "Vegetable Quinoa Bowl",
    "price": 5.99,
    "category": "Food - Frozen Meals",
    "stock": 38
}, {
    "id": "01K6EQZT1E0TVN05ZNAJ9Y3EN9",
    "name": "Dog Walking Waist Pack",
    "price": 19.99,
    "category": "Pets",
    "stock": 85
}, {
    "id": "01K6EQZT1E6SMRF3MQWAJ7GCXE",
    "name": "Vegetable Curry",
    "price": 5.99,
    "category": "Food - Frozen Foods",
    "stock": 94
}, {
    "id": "01K6EQZT1FWKMC72X5X333KNRD",
    "name": "Whole Grain Hamburger Buns",
    "price": 2.69,
    "category": "Food - Bakery",
    "stock": 9
}, {
    "id": "01K6EQZT1FNA6RYXDB9QMCWMD7",
    "name": "Hibiscus Herbal Tea",
    "price": 3.29,
    "category": "Food - Beverages",
    "stock": 5
}, {
    "id": "01K6EQZT1GR0D194PG7HWDMKWY",
    "name": "Kids' Science Experiment Kit",
    "price": 29.99,
    "category": "Toys",
    "stock": 81
}, {
    "id": "01K6EQZT1G7PN4ZYBXGKA77PYS",
    "name": "LED Strip Lights with Remote Control",
    "price": 29.99,
    "category": "Home",
    "stock": 91
}, {
    "id": "01K6EQZT1H115Z1CB5N102W62H",
    "name": "Sweet Potatoes",
    "price": 0.89,
    "category": "Food - Produce",
    "stock": 93
}, {
    "id": "01K6EQZT1J0KXCTB10F2H6BFYT",
    "name": "Savory Mushroom Risotto",
    "price": 6.49,
    "category": "Food - Gourmet Rice",
    "stock": 39
}, {
    "id": "01K6EQZT1JJNX578C79BFRPPNC",
    "name": "Nut Mix",
    "price": 5.99,
    "category": "Food - Snacks",
    "stock": 68
}, {
    "id": "01K6EQZT1K837PHZVJG5EHPFG4",
    "name": "Pepper Jack Cheese Sticks",
    "price": 2.49,
    "category": "Food - Snacks",
    "stock": 36
}, {
    "id": "01K6EQZT1KWFS9T95MCB0PY1WT",
    "name": "Watercolor Brush Pens",
    "price": 19.99,
    "category": "Art Supplies",
    "stock": 53
}, {
    "id": "01K6EQZT1MR7305YK2TE7BK40F",
    "name": "Nature Explorer Lens Kit",
    "price": 19.99,
    "category": "Toys",
    "stock": 2
}, {
    "id": "01K6EQZT1M3T7C2TN18D3XFD9X",
    "name": "Ginger Turmeric Latte Mix",
    "price": 5.29,
    "category": "Food - Beverages",
    "stock": 17
}, {
    "id": "01K6EQZT1NSEVXBXBV376XTFVN",
    "name": "Sweet Chili Dipping Sauce",
    "price": 2.99,
    "category": "Food - Condiments",
    "stock": 69
}, {
    "id": "01K6EQZT1NRRC6MRACK46S7Z38",
    "name": "Glass Water Bottle",
    "price": 25.99,
    "category": "Fitness",
    "stock": 97
}, {
    "id": "01K6EQZT1P41MP073VYRPK8MEQ",
    "name": "Mixed Nuts",
    "price": 5.99,
    "category": "Food - Snacks",
    "stock": 4
}, {
    "id": "01K6EQZT1P7GZPQ9GWTEX2X4MN",
    "name": "Coconut Almond Granola",
    "price": 4.99,
    "category": "Food - Breakfast",
    "stock": 14
}, {
    "id": "01K6EQZT1Q3Z8AGNNFGHF1GNFQ",
    "name": "Self-Cleaning Cat Litter Box",
    "price": 199.99,
    "category": "Pets",
    "stock": 89
}, {
    "id": "01K6EQZT1QVQSEMSFGGQH4NE64",
    "name": "Ice Cream Scoop",
    "price": 12.99,
    "category": "Kitchen",
    "stock": 97
}, {
    "id": "01K6EQZT1RB1SCXBX330P5FC5W",
    "name": "Pet Bed",
    "price": 39.99,
    "category": "Pets",
    "stock": 54
}, {
    "id": "01K6EQZT1RQ2XJRAM76NMPNTY0",
    "name": "Vegetarian Pizza",
    "price": 5.49,
    "category": "Food - Frozen Foods",
    "stock": 75
}, {
    "id": "01K6EQZT1S62XQSV84Z6RE7NQY",
    "name": "Spicy Salsa Verde",
    "price": 3.49,
    "category": "Food - Condiments",
    "stock": 18
}, {
    "id": "01K6EQZT1SESH92J33QJ0MFF0A",
    "name": "Honeycrisp Apples",
    "price": 1.89,
    "category": "Food - Produce",
    "stock": 27
}, {
    "id": "01K6EQZT1TSNGH0WJHDYBMA73Q",
    "name": "Gluten-Free Pancake Mix",
    "price": 5.99,
    "category": "Food - Baking Goods",
    "stock": 1
}, {
    "id": "01K6EQZT1TE6GV81YHDR39W2GW",
    "name": "Garlic Herb Cream Cheese",
    "price": 2.99,
    "category": "Food - Dairy",
    "stock": 99
}, {
    "id": "01K6EQZT1V2Y9VZFGFZFNA49P3",
    "name": "Vegan Chickpea Salad",
    "price": 3.99,
    "category": "Food - Prepared Foods",
    "stock": 69
}, {
    "id": "01K6EQZT1WP0ENMJ0J5SEHNDVE",
    "name": "Peanut Butter Chocolate Chip Bars",
    "price": 4.59,
    "category": "Food - Snacks",
    "stock": 40
}, {
    "id": "01K6EQZT1WY0HMAJ20GR94H4VE",
    "name": "Cookbook",
    "price": 27.99,
    "category": "Books",
    "stock": 54
}, {
    "id": "01K6EQZT1XNS0VYKEYY8EWKPH9",
    "name": "Chocolate Mint Thins",
    "price": 2.99,
    "category": "Food - Snacks",
    "stock": 71
}, {
    "id": "01K6EQZT1YBMPZMVN0F9WD15AH",
    "name": "Maple Cinnamon Granola Bars",
    "price": 3.49,
    "category": "Food - Snacks",
    "stock": 87
}, {
    "id": "01K6EQZT1YQNCQN1RP8BSWTKCB",
    "name": "Frozen Edamame",
    "price": 3.29,
    "category": "Food - Frozen Foods",
    "stock": 40
}, {
    "id": "01K6EQZT1Z65Z4GE4QMZGB6KMC",
    "name": "Essential Oil Roller Bottles",
    "price": 19.99,
    "category": "Health",
    "stock": 60
}, {
    "id": "01K6EQZT20RN9KBZ885JM10DTW",
    "name": "Creamy Spinach Dip",
    "price": 5.99,
    "category": "Food - Prepared Foods",
    "stock": 16
}, {
    "id": "01K6EQZT208M7F7NF9G7PSJ37T",
    "name": "Travel Hair Straightener",
    "price": 29.99,
    "category": "Beauty",
    "stock": 86
}, {
    "id": "01K6EQZT218NS2PQSD5PTPWWWW",
    "name": "Pet Carrier Backpack",
    "price": 39.99,
    "category": "Pets",
    "stock": 32
}, {
    "id": "01K6EQZT22EGEVAHSDEE80PQPB",
    "name": "Peach Slices (canned)",
    "price": 2.49,
    "category": "Food - Canned Goods",
    "stock": 22
}, {
    "id": "01K6EQZT22T7XQQ4G76HQ69R8H",
    "name": "Oversized Denim Shirt",
    "price": 49.99,
    "category": "Clothing - Shirts",
    "stock": 21
}, {
    "id": "01K6EQZT233EN9XYD3HRSYKC77",
    "name": "Organic Whole Grain Oats",
    "price": 2.49,
    "category": "Food - Breakfast",
    "stock": 40
}, {
    "id": "01K6EQZT24QTHXHYE3D2PA5E46",
    "name": "Pet Water Bottle",
    "price": 18.99,
    "category": "Pets",
    "stock": 84
}, {
    "id": "01K6EQZT25RWCZBKMG48QCHT00",
    "name": "Stylish Combat Boots",
    "price": 99.99,
    "category": "Clothing - Shoes",
    "stock": 94
}, {
    "id": "01K6EQZT254DW5MQRXX6QBX4GP",
    "name": "Peach & Mango Salsa",
    "price": 4.49,
    "category": "Food - Snacks",
    "stock": 57
}, {
    "id": "01K6EQZT26KWCR9QK6S03PKJG1",
    "name": "Electric Knife",
    "price": 39.99,
    "category": "Kitchen",
    "stock": 30
}, {
    "id": "01K6EQZT26RMBSNCNF198VBFRT",
    "name": "Rechargeable Battery Organizer",
    "price": 17.99,
    "category": "Home",
    "stock": 60
}, {
    "id": "01K6EQZT27D1W1YG87CZQ8TCP0",
    "name": "Peanut Butter Protein Balls",
    "price": 5.29,
    "category": "Food - Snacks",
    "stock": 5
}, {
    "id": "01K6EQZT28S7HRNF4ZBP09NZ2D",
    "name": "Wireless Security Camera",
    "price": 109.99,
    "category": "Home",
    "stock": 21
}, {
    "id": "01K6EQZT28R0XYHEFA2XZ4Q03H",
    "name": "Raspberry Lemonade Mix",
    "price": 3.99,
    "category": "Food - Beverages",
    "stock": 9
}, {
    "id": "01K6EQZT29ABX10MQRXVK3S5BE",
    "name": "Ultra-Thin Laptop Sleeve",
    "price": 19.99,
    "category": "Accessories",
    "stock": 22
}, {
    "id": "01K6EQZT29KC69SXV0CFKQN37N",
    "name": "Portable SSD",
    "price": 129.99,
    "category": "Storage",
    "stock": 73
}, {
    "id": "01K6EQZT2A1V20WW6K64WPVSDG",
    "name": "Adjustable Laptop Stand",
    "price": 29.99,
    "category": "Office",
    "stock": 40
}, {
    "id": "01K6EQZT2BXE2GWJXS30FA9D1C",
    "name": "Phone Screen Protector",
    "price": 12.99,
    "category": "Accessories",
    "stock": 58
}, {
    "id": "01K6EQZT2BNKVQE242NSHM1AP7",
    "name": "Sweet Potato & Kale Hash",
    "price": 5.49,
    "category": "Food - Prepared Foods",
    "stock": 41
}, {
    "id": "01K6EQZT2CXCEG531MXRX2D1BH",
    "name": "Almond Coconut Granola",
    "price": 3.99,
    "category": "Food - Breakfast Foods",
    "stock": 34
}, {
    "id": "01K6EQZT2CQ60HNJ05FARWVD1B",
    "name": "Puff Pastry",
    "price": 5.49,
    "category": "Food - Bakery",
    "stock": 16
}, {
    "id": "01K6EQZT2DMQC5663S1CQ4QS74",
    "name": "Garlic & Herb Goat Cheese",
    "price": 5.49,
    "category": "Food - Dairy",
    "stock": 35
}, {
    "id": "01K6EQZT2EWYGW5V5HDHM53191",
    "name": "Training Soccer Ball",
    "price": 19.99,
    "category": "Sports",
    "stock": 54
}, {
    "id": "01K6EQZT2EC046PQEHTZSGN51D",
    "name": "Veggie Chips Variety Pack",
    "price": 3.79,
    "category": "Food - Snacks",
    "stock": 16
}, {
    "id": "01K6EQZT2FFQPNHQCGX2AX2YZJ",
    "name": "Chocolate Chip Muffins",
    "price": 3.99,
    "category": "Food - Bakery",
    "stock": 53
}, {
    "id": "01K6EQZT2FJT7XPENK1FGXCCEX",
    "name": "Reusable Snack Bags",
    "price": 14.99,
    "category": "Kitchen",
    "stock": 99
}, {
    "id": "01K6EQZT2GAFJ23MKE87HDXZKN",
    "name": "Vegan Mayonnaise",
    "price": 4.49,
    "category": "Food - Condiments",
    "stock": 15
}, {
    "id": "01K6EQZT2GKDMWY58787PC0T89",
    "name": "Quality Chef Apron",
    "price": 19.99,
    "category": "Kitchen",
    "stock": 37
}, {
    "id": "01K6EQZT2H405V9WGP7NHW1KZ2",
    "name": "Oats",
    "price": 3.29,
    "category": "Food - Grains",
    "stock": 10
}, {
    "id": "01K6EQZT2H1Q8MT1HS5T0ZTP08",
    "name": "Wireless Induction Charger",
    "price": 19.99,
    "category": "Electronics",
    "stock": 90
}, {
    "id": "01K6EQZT2JJ69V5HHZQZVZ9Z2B",
    "name": "Surimi Crab Sticks",
    "price": 4.19,
    "category": "Food - Seafood",
    "stock": 18
}, {
    "id": "01K6EQZT2JJAZGR1TRMN7YTQCB",
    "name": "Coconut Almond Granola",
    "price": 4.99,
    "category": "Food - Breakfast",
    "stock": 63
}, {
    "id": "01K6EQZT2KKGCAX7D4Y8XGZH0M",
    "name": "Scented Soy Candles",
    "price": 19.99,
    "category": "Home",
    "stock": 66
}, {
    "id": "01K6EQZT2KB8552VJTP7HBQRS2",
    "name": "Wire Shelving Unit",
    "price": 69.99,
    "category": "Home",
    "stock": 17
}, {
    "id": "01K6EQZT2M0ZZGMX604DSZ7BQB",
    "name": "Baked Mac and Cheese",
    "price": 5.99,
    "category": "Food - Frozen Foods",
    "stock": 51
}, {
    "id": "01K6EQZT2M0Q2JMASQY98VNQA8",
    "name": "Caramel Apple Taffy",
    "price": 1.99,
    "category": "Food - Confectionery",
    "stock": 85
}, {
    "id": "01K6EQZT2N5VVJQE04T0WKVTNT",
    "name": "Hibiscus Herbal Tea",
    "price": 3.29,
    "category": "Food - Beverages",
    "stock": 38
}, {
    "id": "01K6EQZT2PZ7AQGSHHC3BNSK63",
    "name": "Plant Pot Drip Trays",
    "price": 9.99,
    "category": "Garden",
    "stock": 31
}, {
    "id": "01K6EQZT2PP3DS7EBJJG6SGXA8",
    "name": "Water Bottle with Built-in Fruit Infuser",
    "price": 18.99,
    "category": "Fitness",
    "stock": 62
}, {
    "id": "01K6EQZT2QY7ZP9CGDRVY2WN2X",
    "name": "Kids' Gardening Tools Set",
    "price": 22.99,
    "category": "Toys",
    "stock": 70
}, {
    "id": "01K6EQZT2QZCH31H5Z4GJGB156",
    "name": "Corn Tortillas",
    "price": 2.49,
    "category": "Food - Bakery",
    "stock": 42
}, {
    "id": "01K6EQZT2Q3GV4N847F1RZGE9M",
    "name": "Pet Camera with Treat Dispenser",
    "price": 149.99,
    "category": "Pets",
    "stock": 66
}, {
    "id": "01K6EQZT2R27CNC9X7SN8YZGSB",
    "name": "Cinnamon Roll Protein Bar",
    "price": 2.99,
    "category": "Food - Snacks",
    "stock": 81
}]

module.exports = products; 