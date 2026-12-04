/* ======================= DATA ======================= */
const L = (title, items, o={}) => ({type:"list", title, items, ...o});
const I = (n, p, d) => ({n, p, d});
const D = (n, a, b) => ({n, p:[a,b], dual:true});

const MENU = [
 { id:"pizzas", nav:"Pizzas", kicker:"Four à pierre", title:"Pizzas", sub:"Pâte maison · mozzarella généreuse", video:["v12","Burratina, roquette & balsamique"], blocks:[
   L("Nos pizzas · I", [
     I("Margherita",15.9,"Sauce tomate, mozzarella, parmesan, olives, basilic, huile d'olive & pesto"),
     I("Tonnara",19.9,"Sauce tomate et mozzarella, thon El Manar, origan & piment de Cayenne"),
     I("Scaloppina",19.9,"Sauce tomate et mozzarella & émincé d'escalope"),
     I("Mexicana",19.9,"Sauce tomate et mozzarella, viande hachée, poivrons & peperoncino"),
     I("Pepperoni Suprema",18.9,"Sauce tomate et mozzarella, pepperoni & tomates cerises"),
     I("Vegetariana",17.9,"Sauce tomate et mozzarella, légumes sautés, peperoncino, tomates cerises & champignons"),
     I("Burratina",21.9,"Sauce tomate et mozzarella, burrata, covelli, sauce balsamique & noix"),
     I("Frutti di Mare",29.9,"Sauce tomate et mozzarella, fruits de mer, sauce balsamique & peperoncino"),
   ]),
   L("Nos pizzas · II", [
     I("Fusion",21.9,"Sauce tomate et mozzarella, thon, jambon, pepperoni & légumes"),
     I("Quattro Formaggi",24.9,"Sauce blanche et mozzarella, roquefort, gruyère & parmigiano"),
     I("Ricotta Verde",22.9,"Sauce blanche, mozzarella, épinards, ricotta & escalope"),
     I("Bianca",19.9,"Sauce blanche, mozzarella, jambon fumé & champignons"),
     I("Tartufo",23.9,"Sauce blanche, mozzarella, sauce truffe, champignons, roquette & parmesan"),
     I("Nordica",23.9,"Sauce blanche, mozzarella, saumon fumé ou sauce truffe, noix, sauce balsamique & brocoli"),
     I("Smoky Pollo",24.9,"Sauce blanche et mozzarella, poulet fumé, champignons, poivrons & oignons"),
   ], {note:"<b>Pâte signature blé complet</b> : + 3 DT"}),
   {type:"offer", k:"À partager", title:"Al Vero Signature", text:"4 pizzas de 20 cm + 3 sauces + boisson gazeuse 1 L", price:44.9},
   L("Calzone", [
     I("Escalope jambon mozzarella",14.9),
     I("Escalope crispy",14.9),
     I("Viande hachée",15.9),
   ], {card:true, note:"Sauce tomate, mozzarella & portion"}),
 ]},

 { id:"pates", nav:"Pâtes", kicker:"Fatte con amore", title:"Nos <em>pâtes</em>", sub:"Au choix : Penne · Spaghetti · Tagliatelles · Rigatoni", photo:["seafood-pasta","Spaghetti fruits de mer"], blocks:[
   {type:"groups", groups:[
     {t:"Sauce blanche", c:"#f4f1e8", items:[I("Alfredo",21.9),I("4 Fromages",23.9),I("Spinaci pollo",29.9)]},
     {t:"Sauce tomate", c:"#c9353f", items:[I("Puttanesca",20.9),I("Bolognaise",23.9),I("Provençale",21.9),I("Spaghetti fruits de mer",35.9),I("Arrabbiata",16)]},
     {t:"Sauce rosée", c:"#e58a8a", items:[I("Rigatoni saumon",35.9)]},
     {t:"Sauce pesto", c:"#1f9d57", items:[I("Rigatoni poulet",24.9),I("Burrata",21.9),I("Chevrette panée",29.9)]},
   ]},
   {type:"offer", k:"Combo", title:"2 pâtes + 2 canettes", text:"2 pâtes au choix + 2 canettes + bouteille d'eau 1 L<small>Fruits de mer et Rigatoni saumon non inclus</small>", price:49.9},
   {type:"options", items:[["Option 1","Pâte sans gluten",3],["Option 2","Pasta bowl",3],["Option 3","Pâte blé complet",3]]},
 ]},

 { id:"sandwichs", nav:"Sandwichs", kicker:"Pain puccia", title:"Sandwichs", sub:"Portfolio · pain puccia", photo:["sandwich","Pain puccia garni"], blocks:[
   L("Portfolio · Pain puccia", [
     I("Escalope grillée",12.5),I("Crispy ou pané",13.5),I("Steak haché",14.5),I("Escalope champignons",14.5),
     I("Thon",12.5),I("Chawarma",12.5),I("Chevrette panée",17),I("Al Vero",17),
   ], {note:"Garniture : mozzarella + oignons caramélisés + poivron + aubergine + tomate + laitue + 2 sauces + portion <b>(sauf Al Vero)</b>"}),
   L("Sandwich Rustica", [
     D("Escalope",10,13),D("Thon",10,13),D("Chawarma",10,13),D("Pané",10,13),
   ], {dualHead:["Sans fromage","Avec fromage"]}),
   {type:"offer", k:"Combo", title:"2 sandwichs + boisson", text:"2 sandwichs + boisson gazeuse 1 L<small>Sandwich Al Vero et chevrette panée non inclus</small>", price:28.9},
 ]},

 { id:"salades", nav:"Salades & Bowls", kicker:"Frais & généreux", title:"Salades <em>&</em> Bowls", sub:"Menu enfant inclus", photo:["salad","Salade généreuse"], blocks:[
   L("Salades", [
     I("César",17.9,"Laitue, tomates cerises, croûtons, graines de chia, roquette, escalope, graines de courge, œuf poché, grana padano & sauce César"),
     I("Burrata",22.9,"Une burratina, croûtons, gruyère, parmigiano, laitue, roquette & tomates cerises"),
     I("Protéinée Al Vero",24.9,"Laitue, riz, tomates cerises, escalope, maïs, 1 œuf dur, poulet fumé, persil, mix de graines & sauce fromagère"),
     I("Chevrette panée",25.9,"Salade mixte, sauce salade, fromage râpé, chips tortilla & chevrettes panées"),
   ]),
   L("Bowls", [
     I("Bowl escalope",18.9),I("Bowl chevrette panée",23.9),I("Bowl chawarma",13.9),I("Bowl jambon fumé",19.9),I("Bowl pané",19.9),I("Bowl bacon",22.9),
   ], {note:"<b>Tous nos bowls sont servis avec du riz</b> · Salade variée · frites · noix · nachos · sauce fromage · sauce César · sauce KFC"}),
   {type:"offer", k:"Combo", title:"2 bowls + 2 canettes", text:"2 bowls + 2 canettes<small>Chevrette panée non incluse</small>", price:39.9},
   L("Menu enfant", [I("Mini pizza + frites + canette",15.8),I("Nuggets + frites + canette",15.8)], {card:true}),
 ]},

 { id:"plats", nav:"Plats", kicker:"Cuisine du chef", title:"Nos <em>plats</em>", sub:"Du terroir à la mer", photo:["paella","Paella royale terre & mer"], blocks:[
   L("Plats à base de volaille", [
     I("Suprême de poulet gratiné",23.9,"Suprême de poulet gratiné, riz, salade, frites & pain maison"),
     I("Escalope grillée ou panée",21.9,"Escalope de poulet, riz, salade, frites & pain maison"),
     I("Poulet sauce au choix",23.9,"Sauce champignons ou fromage · portion d'escalope, légumes sautés, frites & riz"),
     I("Plat chawarma poulet",21.9,"Chawarma, riz, pain maison, frites, laitue & tomate"),
   ]),
   L("Plats fruits de mer", [
     I("Calamars panés",21.9,"8 pièces de calamars, riz, frites & légumes sautés"),
     I("Paella royale terre & mer",49.9,"Pour 2 personnes : calamars, seiche, moules fraîches, crevettes, crabe, morceaux de poulet, merguez & riz safrané"),
     I("Al Vero Signature Mer",61.9,"Dorade 200 g, crevettes, seiche, calamars, chevrettes, moules fraîches, mélange de panés et de frais & riz safrané"),
   ]),
   L("Risotto", [I("Risotto poulet champignons",24.9),I("Risotto crevettes",38.9)]),
   L("Chachlik & Fajitas", [I("Chachlik poulet",23.9),I("Chachlik crevette",28.9),I("Fajitas à la crème",21.9),I("Fajitas sauce rouge",22.9)]),
   L("Lasagne & Crêpe fourrée", [
     I("Lasagne bolognaise",22,"Pâtes à lasagne, sauce bolognaise, viande hachée, mozzarella & huile d'olive"),
     I("Crêpe fourrée Rustica",20,"Crêpe garnie d'escalope dorée, sauce crémeuse & fromage fondu"),
   ]),
   L("Suppléments", [
     I("Mozzarella",4),I("Frites",4),I("Champignons",3),I("Jambon fumé",3),I("Escalope ou chawarma",4.5),I("Roquefort",4.5),
     I("Œuf",1),I("Gruyère",5),I("Parmigiano",6),I("Viande hachée",8),I("Chevrettes",8),I("Thon",4),
   ], {supp:true, card:true}),
 ]},

 { id:"matin", nav:"Ciao Mattina", kicker:"Petits-déjeuners & douceurs", title:"Ciao <em>Mattina</em>", sub:"Pain perdu, crêpes & gourmandises", blocks:[
   L("Pain perdu sucré", [I("Pain perdu Nutella",17.9),I("Pain perdu crème de pistache",17.9),I("Pain perdu caramel",15.9),I("Pain perdu tiramisu",15.9)]),
   L("Pain perdu salé", [I("Saumon avocat",25.9),I("Ricotta épinards",15.9),I("Poulet champignons",16.9)]),
   L("Crêpes sucrées", [I("Nutella",15.9),I("À la crème de pistache",19.9),I("Fruits secs",19.9)]),
   L("Crêpes salées", [I("Thon fromage",18.9),I("Jambon & fromage",16.9)]),
   L("Charcuterie", [I("Assiette charcuterie",14.9)]),
   L("Café", [I("Café au choix",4.5)]),
   L("Gourmandise", [I("Cheese cake",9),I("Fondant",7),I("Tiramisu",8)]),
 ]},

 { id:"boissons", nav:"Boissons", kicker:"À boire", title:"Boissons", sub:"", photo:["soup","Les soupes du moment"], blocks:[
   L("Boissons", [I("Canette",2.5),I("Eau 0,5 L",1.5),I("Bouteille d'eau 1 L",2.5),I("Boisson gazeuse 1 L",5),I("Bouteille citron",3.5),I("Jus citronnade",5),I("Fraisa",9)], {card:true}),
 ]},
];

