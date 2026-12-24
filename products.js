// All products and image links live here. Edit this file to add, remove or reprice suits.
// Write the full image file name, including .jpg or .png.
// The first image is shown on the card; all images open with "View".
// old = crossed-out price (optional). soldOut: true hides the buying buttons.
const P = (id, name, pieces, price, images, extra = {}) =>
  ({ id, name, pieces, price, images: images.map(f => "images/" + f), ...extra });

const PRODUCTS = [
  P("black-khaddar",  "Black Khaddar Suit",       3, 3199, ["black_khaddar.jpg"]),
  P("blue-khaddar",   "Blue Khaddar Suit",        3, 3799, ["blue_khaddar.jpg"]),
  P("bluepatch",      "Blue Patch Khaddar Suit",  3, 3999, ["blue_patch_khaddar.jpg"]),
  P("green-khaddar",  "Green Khaddar Suit",       3, 3999, ["green_khaddar.jpg"]),
  P("maroon-khaddar", "Maroon Khaddar Suit",      3, 3499, ["mahroon_khaddar.jpg"]),
  P("orange-khaddar", "Orange Khaddar Suit",      3, 3999, ["orange_khaddar.jpg"]),
  P("pink-khaddar",   "Pink Khaddar Suit",        3, 4499, ["pink_khaddar.jpg"]),
  P("Blue_Floral ",    "Blue Floral  Suit",        3, 4299, ["Blue_Floral .png"]),
  P("orange",         "Orange Suit",              3, 2999, ["orange.jpg"]),
  P("darkblue",       "Dark Blue Suit",           3, 5499, ["dark_blue.png"]),
  P("green",          "Green Suit",               3, 4299, ["green.png"]),
  P("greywhite",      "Grey and White Suit",      3, 2999, ["grey_white.png"]),
  P("pinkwhite",      "Pink and White Suit",      3, 3199, ["pink_white.jpg"]),
  P("purple",         "Purple Suit",              3, 5499, ["purple.png"]),
  P("red",            "Red Suit",                 3, 3799, ["red.jpg"]),
  P("whitemix",       "White Mix Suit",           3, 3799, ["white_mix.jpg"]),
  P("green_khaddar ",       "green khaddar  Suit",           3, 4599, ["green_khaddar2.jpg"]),
  P("whitered",       "White and Red Suit",       3, 2550, ["white_red.jpg"]),
];