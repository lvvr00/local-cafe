Angkor Café

Website for a made-up coffee and pastry shop in Phnom Penh. It's a class project for web dev, so it's just HTML, CSS and a bit of JavaScript. No frameworks.

We wanted someone to be able to look at the site and get a feel for the café before actually going there, so we tried to make it look warm and cozy instead of plain.

Pages
index.html – home page (hero, menu highlights, events, and photos of the café's corners)
about.html – our story
menu.html – drinks and pastries
news.html – events, promos and the stamp card
contact.html – hours, map and contact form
order.html – order form
nutrition.html – nutrition info, ingredients and allergens for each item
How to run it

Clone it and open the folder in VS Code, then open index.html with Live Server. Opening the file straight in a browser works too.

git clone https://github.com/lvvr00/local-cafe.git
How the files are set up

All the pages use css/style.css, which imports the other stylesheets (one per page, plus typography.css). The JavaScript for everything is in script.js, and the images are in assets/.

Responsive

Tablet is up to 1024px and phone is up to 900px. The home page menu tiles and the nutrition page use these. The other pages still have their own breakpoints, so I still need to change those.
