// Leçons, citations et vies, assemblées depuis equipe/*.json
const VILLAGE=[
{
"t": "L'argent",
"d": "Prix, banques, impôts, crises.",
"l": [
{
"t": "À quoi sert l'argent",
"h": "Au début, le village n'a pas de jetons. Tom veut du pain et propose des œufs. Mais Léa a déjà des œufs : elle veut des chaussures. Tom doit donc trouver un cordonnier qui aime les œufs. Il y passe la matinée. Nora propose alors un jeton que tout le monde accepte. Tom vend ses œufs à n'importe qui, garde ses jetons, puis achète son pain. Le jeton rend trois services. Il sert à payer, à comparer les prix et à garder de la valeur pour demain.",
"i": "L'argent est un outil accepté par tous pour payer, comparer les prix et garder de la valeur.",
"v": "Un billet de 20 € n'est qu'un papier. Il fonctionne parce que chacun est sûr que le suivant l'acceptera. L'argent repose donc sur la confiance, et sur la loi qui l'encadre.",
"q": "Pourquoi Tom perd-il sa matinée avant l'arrivée des jetons ?",
"r": "Il doit trouver quelqu'un qui a ce qu'il cherche et qui veut ses œufs."
},
{
"t": "Pourquoi les prix montent",
"h": "Dans le village, il y a 10 pains et 10 jetons. Un pain coûte environ un jeton. Une nuit, chacun reçoit deux fois plus de jetons. Au matin, tout le monde se sent riche et court chez Léa. Mais elle n'a toujours que 10 pains. Les gens proposent plus pour être servis, et le pain passe vers deux jetons. Personne ne mange mieux qu'hier. Les prix peuvent aussi monter si la farine coûte plus cher à Léa. Quand presque tous les prix montent ensemble, on parle d'inflation.",
"i": "Plus d'argent sans plus de choses à acheter, ce n'est pas plus de richesse.",
"v": "Si ton salaire monte de 2 % et les prix de 5 %, tu peux acheter moins qu'avant, même avec un chiffre plus gros sur ta fiche de paie.",
"q": "Pourquoi le pain passe-t-il à deux jetons ?",
"r": "Il y a plus de jetons, mais toujours le même nombre de pains."
},
{
"t": "Comment une banque prête",
"h": "Léa veut un four à 100 jetons, mais elle n'en a que 20. Elle va voir Sam, le banquier. Sam vérifie qu'elle vend assez de pain pour rembourser. Puis il écrit dans son carnet : « Compte de Léa, 80 jetons de plus. » Léa peut payer son four tout de suite. En échange, elle rendra les 80 jetons petit à petit, plus un supplément. Ce supplément s'appelle l'intérêt. Il paie le service de Sam et le risque qu'il prend. Si trop de clients ne remboursent pas, Sam est en danger.",
"i": "Un crédit te donne de l'argent aujourd'hui contre une promesse de rembourser davantage demain.",
"v": "Quand une banque accorde un prêt, elle inscrit la somme sur ton compte. L'essentiel de l'argent moderne naît ainsi, par une écriture. Des règles obligent les banques à garder des réserves de sécurité.",
"q": "Pourquoi Léa rend-elle plus que 80 jetons ?",
"r": "Elle paie l'intérêt : le prix du service et du risque pris par Sam."
},
{
"t": "La boule de neige des intérêts",
"h": "Malik place 100 jetons chez Sam. Sam lui verse 5 % d'intérêts par an. Après un an, Malik a 105 jetons. Il n'y touche pas. L'année suivante, les 5 % sont calculés sur 105, et non sur 100. Il gagne donc un peu plus que la première fois. C'est comme une boule de neige : plus elle est grosse, plus elle ramasse de neige à chaque tour. Au bout de 20 ans, Malik a environ 265 jetons. Sans cet effet boule de neige, il en aurait seulement 200.",
"i": "Avec les intérêts composés, tes intérêts produisent eux aussi des intérêts, et le temps fait le gros du travail.",
"v": "La boule roule dans les deux sens. Une épargne grossit lentement, mais une dette non remboursée grossit aussi, souvent plus vite. Regarde toujours deux choses : le taux et la durée.",
"q": "Pourquoi Malik gagne-t-il plus la deuxième année ?",
"r": "Les 5 % sont calculés sur 105 jetons, car les premiers intérêts sont restés placés."
},
{
"t": "Le thermostat de la banque centrale",
"h": "Imagine une grande banque qui prête seulement aux banquiers comme Sam. C'est la banque centrale. Quand les prix montent trop vite, elle demande plus d'intérêts à Sam. Sam augmente alors ses propres taux. Léa trouve le crédit trop cher et repousse l'achat d'un second four. Les villageois achètent moins, et les prix se calment. Si l'activité s'endort, la banque centrale peut baisser son taux. Emprunter devient plus facile. C'est un thermostat : il agit avec retard, et trop fort, il refroidit toute la maison.",
"i": "En changeant le prix du crédit, la banque centrale freine ou relance les dépenses pour calmer les prix.",
"v": "Dans la zone euro, ce rôle revient à la Banque centrale européenne. Elle vise 2 % d'inflation à moyen terme. Ses décisions influencent le taux des nouveaux prêts immobiliers et de certaines épargnes.",
"q": "Que fait la banque centrale quand les prix montent trop vite ?",
"r": "Elle augmente ses taux, ce qui rend le crédit plus cher et freine les achats."
},
{
"t": "Le pot commun des impôts",
"h": "Le pont du village s'effondre. Tout le monde l'utilise, mais personne ne veut payer seul. Nora, la maire, propose un pot commun. Chacun y verse des jetons selon des règles votées. Le pot répare le pont, paie l'école de Malik et aide les malades. Alors commencent les vraies discussions. Qui doit verser le plus ? Que faut-il financer en premier ? Certains veulent un gros pot et beaucoup de services. D'autres préfèrent un petit pot et plus de jetons dans leur poche. C'est un choix que le village tranche par le vote.",
"i": "L'impôt est une contribution obligatoire qui finance ce que le groupe décide de payer ensemble.",
"v": "En France, tu paies l'impôt même sans remplir de déclaration. La TVA est une taxe comprise dans le prix de presque tous tes achats. Regarde un ticket de caisse : son montant y figure souvent.",
"q": "Pourquoi le village crée-t-il un pot commun ?",
"r": "Pour payer ensemble ce qui sert à tous et que personne ne veut financer seul."
},
{
"t": "Quand un pays s'endette",
"h": "Cette année, le pot commun reçoit 90 jetons, mais le village en dépense 100. Il manque 10 jetons. Ce trou d'une année s'appelle le déficit. Nora emprunte donc 10 jetons. L'année suivante, il en manque encore 10, et elle emprunte à nouveau. Le total à rembourser atteint 20 jetons : c'est la dette. Emprunter peut servir à bâtir un pont utile pendant 50 ans. Cela peut aussi payer des dépenses vite oubliées. Dans les deux cas, il faut verser des intérêts. Si les prêteurs s'inquiètent, ils demandent un taux plus élevé.",
"i": "Le déficit est le trou d'une année, la dette est l'addition de ce qui reste à rembourser.",
"v": "La dette publique française dépasse la valeur de tout ce que le pays produit en un an, le PIB. L'Insee, l'institut public de statistiques, publie le chiffre exact chaque trimestre. Les économistes débattent du niveau à ne pas dépasser.",
"q": "Quelle différence y a-t-il entre déficit et dette ?",
"r": "Le déficit concerne une seule année, la dette est le total qui reste à rembourser."
},
{
"t": "Acheter un morceau d'entreprise",
"h": "Ada veut construire un moulin. Au lieu d'emprunter, elle découpe son entreprise en 100 parts. Chaque part s'appelle une action. Malik en achète une : il possède un centième du moulin. Si le moulin gagne de l'argent, Malik peut en recevoir une partie, le dividende. S'il veut vendre sa part, il va sur la place du marché. Cette place est la Bourse. Un matin, une rumeur annonce une mauvaise récolte. Beaucoup veulent vendre, peu veulent acheter, et le prix de l'action baisse. Pourtant, le moulin tourne exactement comme la veille.",
"i": "Une action est une part d'entreprise, et son prix suit ce que les gens imaginent de l'avenir.",
"v": "Une action peut monter fortement ou perdre toute sa valeur. Mettre tous ses œufs dans le même panier augmente le danger. Un gain élevé promis « sans risque » est un signal d'arnaque.",
"q": "Pourquoi l'action baisse-t-elle alors que le moulin tourne normalement ?",
"r": "À cause d'une rumeur, beaucoup veulent vendre et peu veulent acheter."
},
{
"t": "Comment une crise se propage",
"h": "Au village, tout le monde croit que le prix des maisons montera toujours. Sam prête donc même à ceux qui peuvent à peine rembourser. Un jour, les prix baissent. Des familles ne remboursent plus, et leurs maisons valent moins que leurs dettes. Sam perd beaucoup de jetons. Les habitants prennent peur et courent tous retirer leur argent. Sam cesse de prêter. Léa ne peut plus acheter sa farine et renvoie son apprenti. Les maisons sont toujours debout, mais la confiance est tombée. Et tout le village s'arrête, comme des dominos.",
"i": "Une crise financière naît souvent de trop de dettes et s'étend quand la confiance disparaît d'un coup.",
"v": "Le 15 septembre 2008, la banque américaine Lehman Brothers fait faillite, et la crise s'aggrave dans le monde entier. En France, une garantie protège les dépôts jusqu'à 100 000 € par client et par banque.",
"q": "Pourquoi Léa souffre-t-elle d'un problème de maisons ?",
"r": "Sam a perdu de l'argent et ne prête plus, donc elle ne peut plus acheter sa farine."
},
{
"t": "Ce qui rend un pays riche",
"h": "Doubler les jetons n'a pas rendu le village plus riche. Alors, qu'est-ce qui marche ? Ada invente un four qui cuit 20 pains avec le bois de 10. Malik apprend à lire aux enfants, qui deviendront mécaniciens ou médecins. Nora répare la route, et Tom livre plus vite. Avec les mêmes 100 habitants, le village produit davantage. C'est la croissance. Mais Malik lève la main. La rivière est-elle encore propre ? Tout le monde a-t-il sa part ? Le total des pains ne répond pas à ces questions.",
"i": "Un pays s'enrichit surtout en apprenant à produire mieux, pas en imprimant plus d'argent.",
"v": "Le PIB additionne la valeur produite en un an. Il ne montre ni le partage, ni la santé, ni l'état de la nature. Quand on annonce « la croissance », demande aussi : pour qui, et à quel prix ?",
"q": "Comment le village produit-il plus avec autant d'habitants ?",
"r": "Grâce à de meilleurs outils, à l'instruction et à une bonne route."
}
]
},
{
"t": "Les entreprises",
"d": "Comment on gagne de l'argent, et comment on en perd.",
"l": [
{
"t": "Créer de la valeur",
"h": "Un sac de farine, de l'eau et du sel traînent sur la table de Léa. Personne n'en ferait son déjeuner. Léa mélange, pétrit, attend et cuit. Deux heures plus tard, les voisins font la queue pour un pain chaud. Les ingrédients valaient 1 jeton, le pain en vaut 3 pour eux. Léa n'a pas fabriqué de jetons. Elle a transformé des choses peu utiles en une chose désirée. Si elle brûle son pain, elle a travaillé autant, mais personne n'en veut. L'effort seul ne suffit donc pas.",
"i": "Créer de la valeur, c'est transformer quelque chose pour que ce soit plus utile à quelqu'un.",
"v": "Un coiffeur, un plombier ou une application de cartes vendent un avant et un après. Pour comprendre une entreprise, demande-toi ce qui va mieux pour le client une fois qu'il a payé.",
"q": "Pourquoi un pain brûlé ne crée-t-il pas de valeur ?",
"r": "Léa a travaillé, mais le résultat n'est utile à personne."
},
{
"t": "Coût, prix et bénéfice",
"h": "Léa vend chaque pain 3 jetons. Elle se croit riche avec 100 pains vendus : 300 jetons ! Malik lui tend une feuille. « Compte ce qui sort. » La farine et le bois coûtent 100 jetons. Le loyer coûte 80 jetons. L'apprenti reçoit 90 jetons. Total : 270. Il lui reste 30 jetons, avant l'impôt. Les 300 jetons s'appellent le chiffre d'affaires. Les 270 sont les coûts. Les 30 sont le bénéfice. Si Léa baisse son prix à 2 jetons sans vendre plus, elle perd de l'argent à chaque fournée.",
"i": "Ce qui entre n'est pas ce qu'on gagne : le bénéfice est ce qui reste après tous les coûts.",
"v": "Quand un vendeur annonce « 10 000 € de ventes par mois », demande ce qu'il reste après la publicité, les achats, les frais et les impôts. Il reste parfois très peu, ou rien.",
"q": "Pourquoi Léa ne gagne-t-elle pas 300 jetons ?",
"r": "Elle doit payer 270 jetons de coûts, il lui reste donc 30 jetons."
},
{
"t": "Gagner de l'argent et être à sec",
"h": "L'auberge commande 200 pains pour une fête. Léa est ravie : elle va faire un beau bénéfice. Mais l'auberge paiera dans deux mois. En attendant, Léa doit acheter la farine aujourd'hui et payer l'apprenti vendredi. Vendredi, sa caisse est vide. Pourtant, sur le papier, elle gagne de l'argent. C'est comme une baignoire : beaucoup d'eau doit arriver, mais le robinet s'ouvrira trop tard. L'argent vraiment disponible s'appelle la trésorerie. Léa apprend à demander une avance avant toute grosse commande.",
"i": "Une entreprise peut faire des bénéfices et tomber quand même, si l'argent arrive trop tard.",
"v": "Pour ton propre argent, c'est pareil. Un salaire versé le 30 ne paie pas un loyer prélevé le 5. Note les dates d'entrée et de sortie, pas seulement les montants.",
"q": "Pourquoi la caisse de Léa est-elle vide le vendredi ?",
"r": "Elle paie ses frais tout de suite, mais l'auberge la paiera dans deux mois."
},
{
"t": "Trouver le vrai besoin du client",
"h": "Ada invente une machine superbe qui coupe le pain en étoiles. Elle y passe un an. Le jour du marché, tout le monde applaudit, mais personne n'achète. Déçue, elle s'assoit avec Tom et l'écoute. Tom se plaint : son pain durcit en deux jours. Ada fabrique alors une simple boîte qui le garde frais. Elle en montre trois avant d'en produire cent. Les trois partent en une heure. La boîte est moins impressionnante que la machine. Mais elle répond à un problème que les gens ont vraiment.",
"i": "Les gens n'achètent pas une belle idée, ils achètent la solution à un problème qu'ils ressentent.",
"v": "Avant de lancer un projet, ne demande pas : « Mon idée te plaît ? » Demande plutôt : « Quand as-tu eu ce problème, et qu'as-tu fait ? » Les actes passés trompent moins que les compliments.",
"q": "Pourquoi la boîte se vend-elle mieux que la machine ?",
"r": "Elle règle un vrai problème : le pain qui durcit trop vite."
},
{
"t": "À quoi sert la concurrence",
"h": "Pendant des années, Léa est la seule boulangère. Son pain devient cher et parfois trop cuit. Les clients râlent, mais ils n'ont pas le choix. Puis Paul ouvre une boulangerie en face. Léa se réveille : elle soigne sa cuisson, baisse un peu ses prix et crée un pain aux noix. Les clients sont gagnants. Un soir, Paul lui souffle : « Fixons le même prix élevé, en secret. » Léa refuse. Avec cet accord, ils auraient gagné plus sans rien améliorer. Le village aurait payé la note.",
"i": "La concurrence pousse les entreprises à faire mieux ou moins cher, car le client peut partir.",
"v": "En France, les ententes secrètes sur les prix sont interdites. L'Autorité de la concurrence peut les sanctionner. De ton côté, comparer deux ou trois offres suffit souvent à faire jouer la concurrence.",
"q": "Pourquoi Léa améliore-t-elle son pain ?",
"r": "Paul s'est installé en face, donc ses clients peuvent désormais partir."
},
{
"t": "Une marque est une promesse",
"h": "Au marché, deux pains semblent identiques. L'un porte un petit épi gravé : c'est la marque de Léa. Les voyageurs choisissent l'épi, même un jeton plus cher. Pourquoi ? Ils ne peuvent pas goûter avant d'acheter. L'épi leur rappelle que Léa ne les a jamais déçus. Il leur évite d'hésiter. Un jour, Léa vend du pain rassis sous le même signe. La nouvelle fait le tour du village en une matinée. Il lui avait fallu dix ans pour gagner cette confiance. Le dessin est resté le même, mais la promesse est cassée.",
"i": "Une marque vaut par la confiance qu'elle a gagnée, pas par son dessin.",
"v": "Au supermarché, compare la liste des ingrédients et le prix au kilo d'un produit de marque et d'un autre. Tu sauras si tu paies une vraie différence, une habitude ou une image.",
"q": "Pourquoi les voyageurs paient-ils le pain à l'épi plus cher ?",
"r": "Le signe leur rappelle que Léa ne les a jamais déçus."
},
{
"t": "Pourquoi quelqu'un investit",
"h": "Ada veut produire mille boîtes à pain, mais il lui manque 200 jetons. La banque hésite : le projet est risqué. Malik lui propose autre chose. Il donne 200 jetons et reçoit 20 % de l'entreprise. Si Ada échoue, Malik perd ses jetons, et elle ne lui doit rien. Si elle réussit, il possède un cinquième de quelque chose de grand. En échange, Ada n'est plus tout à fait seule à décider. C'est comme couper son gâteau : sa part est plus petite, mais le gâteau peut devenir bien plus gros.",
"i": "Un investisseur partage le risque et le succès, alors qu'un prêteur veut être remboursé.",
"v": "Quand une jeune entreprise annonce qu'elle a « levé des millions », elle n'a pas gagné cet argent. Elle a vendu une part d'elle-même. Elle doit encore prouver que son activité peut rapporter.",
"q": "Que perd Ada quand elle accepte les jetons de Malik ?",
"r": "Elle cède 20 % de son entreprise et une partie de sa liberté de décider."
},
{
"t": "Ce que le patron et le salarié échangent",
"h": "Léa embauche Jules. Chaque matin, Jules apporte son temps et son savoir-faire. Léa apporte le four, les clients et l'organisation. Un mois, les ventes chutent. Léa ne gagne rien, mais elle doit quand même payer Jules. Le mois suivant, les ventes explosent. Léa garde le bénéfice, et Jules reçoit le salaire prévu. Jules a plus de sécurité, même s'il peut perdre son emploi. Léa prend plus de risque et décide. Ils ont besoin l'un de l'autre, mais ne veulent pas toujours la même chose. Alors ils discutent des salaires, des horaires et du partage.",
"i": "Le salarié échange son travail contre un salaire prévu, le patron décide et prend le risque du résultat.",
"v": "Pour négocier, prépare des faits : ce que tu as réalisé, ce que cela a apporté et les salaires pratiqués ailleurs. En France, la loi fixe des minimums. Les conventions collectives, des accords par métier, peuvent en ajouter.",
"q": "Que se passe-t-il pour Jules quand les ventes chutent ?",
"r": "Il reçoit quand même son salaire, alors que Léa ne gagne rien."
},
{
"t": "Pourquoi les plateformes grossissent",
"h": "Ada ouvre une grande place couverte. Les vendeurs s'y installent parce que les acheteurs y viennent. Les acheteurs y viennent parce que les vendeurs y sont. Plus il y a de monde, plus la place attire du monde. Au début, l'entrée est gratuite. Bientôt, plus personne ne va ailleurs. Ada fait alors payer les vendeurs. Elle décide aussi qui sera placé près de la porte. Léa proteste, mais partir signifierait perdre ses clients. Ada ne fabrique ni pain ni fromage. Pourtant, elle tient la porte par laquelle tout passe.",
"i": "Une plateforme relie des gens entre eux, et chaque nouveau venu la rend plus utile et plus puissante.",
"v": "L'Union européenne impose des règles spéciales aux plus grandes plateformes. Elles visent par exemple des services de Google, Amazon, Apple et Meta. Si un service est gratuit, cherche qui paie : souvent, c'est la publicité.",
"q": "Pourquoi Léa ne quitte-t-elle pas la place d'Ada ?",
"r": "Tous les acheteurs y sont, donc partir lui ferait perdre ses clients."
},
{
"t": "Pourquoi des entreprises meurent",
"h": "Le vieux Marcel fabrique les meilleures bougies de la région. Un jour, Ada installe des lampes électriques. Marcel en avait pourtant construit une lui-même ! Il l'a rangée au placard, de peur qu'elle nuise à ses bougies. Les clients partent un par un. Marcel emprunte pour tenir, et sa caisse se vide. Il finit par fermer. Dans la rue d'à côté, une échoppe ferme aussi, mais pour une autre raison. Elle vendait sous ses coûts. Une troisième a grandi trop vite. Il y a donc plusieurs façons de tomber.",
"i": "Une entreprise meurt quand elle n'est plus utile, ne gagne plus assez ou ne peut plus payer à temps.",
"v": "Un ingénieur de Kodak construit un appareil photo numérique dès 1975. L'entreprise, attachée à la pellicule, ne peut plus payer ses dettes en 2012, puis se réorganise sous le contrôle d'un juge. L'histoire a d'autres causes, mais la peur du changement a compté.",
"q": "Pourquoi Marcel a-t-il caché sa lampe ?",
"r": "Il avait peur qu'elle fasse baisser ses ventes de bougies."
}
]
},
{
"t": "La vie pratique",
"d": "Budget, contrats, santé, arnaques, décisions.",
"l": [
{
"t": "Savoir où part ton argent",
"h": "Jules, l'apprenti, reçoit 100 jetons par mois. Le 20, il n'a plus rien et ne comprend pas. « J'ai dû en perdre ! » Léa lui donne trois bocaux. Le premier sert à l'obligatoire : loyer, repas, chauffage. Le deuxième sert à plus tard. Le troisième sert au plaisir. Le jour de la paie, Jules remplit les bocaux avant de dépenser. Il découvre aussi un trou : une petite brioche chaque jour lui coûtait 15 jetons par mois. Il n'arrête pas les brioches. Il choisit simplement combien il en veut.",
"i": "Un budget ne t'interdit pas de dépenser, il t'aide à décider avant que l'argent disparaisse.",
"v": "Prends tes relevés des trois derniers mois. Classe chaque dépense : obligatoire, plus tard ou plaisir. Commence par repérer les abonnements oubliés. C'est souvent l'économie la plus facile, car elle ne demande qu'un seul effort.",
"q": "À quel moment Jules remplit-il ses bocaux ?",
"r": "Le jour de la paie, avant de dépenser."
},
{
"t": "Le vrai prix d'un crédit",
"h": "Jules veut une belle charrette à 500 jetons. Le vendeur sourit : « Seulement 20 jetons par mois ! » Jules regarde son budget : 20 jetons, ça passe. Malik lui prête son crayon. « Combien de mois ? » Trente. Trente fois 20 font 600 jetons. La charrette coûte donc 100 jetons de plus. Et si Jules signe cinq petits crédits, il rendra 100 jetons chaque mois, toute sa paie. Une petite mensualité est comme un petit caillou dans un sac. Un seul ne pèse rien. Mais un sac plein te cloue au sol.",
"i": "Ne regarde pas seulement la mensualité : regarde le coût total et la durée.",
"v": "Compare les crédits avec le TAEG, le taux qui réunit les intérêts et les frais obligatoires. En France, tu as en principe 14 jours pour renoncer à un crédit à la consommation. En difficulté, les Points Conseil Budget aident gratuitement.",
"q": "Combien coûte vraiment la charrette à crédit ?",
"r": "600 jetons, soit 100 de plus que son prix."
},
{
"t": "Ton parapluie pour les coups durs",
"h": "En plein hiver, le poêle de Tom casse. La réparation coûte 60 jetons. Tom n'a rien de côté. Il emprunte vite, à un mauvais taux, et rembourse pendant un an. La même semaine, le poêle de Malik casse aussi. Malik ouvre une boîte où il glisse 5 jetons chaque mois. Il paie, puis il va dormir. Les deux ont eu la même panne. L'un a eu une catastrophe, l'autre un simple ennui. On achète son parapluie avant l'orage, pas dessous. Au printemps, Malik recommence à remplir sa boîte.",
"i": "Une épargne de secours transforme une catastrophe en simple contretemps.",
"v": "Un repère souvent cité est de viser un à trois mois de dépenses courantes. Ce n'est pas une règle. Même une petite somme aide. Garde-la disponible à tout moment, et programme un virement automatique si possible.",
"q": "Pourquoi la panne de Malik n'est-elle pas une catastrophe ?",
"r": "Il avait mis de l'argent de côté avant, donc il paie sans emprunter."
},
{
"t": "Ce que dit un contrat de travail",
"h": "Souviens-toi : Jules a été embauché sur une simple poignée de main. Léa lui parle de 100 jetons par mois. Au bout de deux semaines, elle lui demande de venir aussi le dimanche. Jules pensait que non. Chacun se souvient d'une conversation différente, et chacun est sincère. Nora leur conseille d'écrire les règles du jeu. Quel travail ? Quels horaires ? Quel salaire ? À partir de quand, et jusqu'à quand ? Comment se quitte-t-on ? Ils écrivent tout sur une feuille et signent. Le dimanche suivant, plus personne ne se dispute.",
"i": "Un contrat de travail fixe ce que chacun doit à l'autre, pour ne pas compter sur la mémoire.",
"v": "Un CDI, à durée indéterminée, n'a pas de date de fin. Un CDD, à durée déterminée, est temporaire. Il doit être écrit et remis au plus tard deux jours ouvrables après l'embauche. Garde ton contrat et toutes tes fiches de paie.",
"q": "Pourquoi Jules et Léa se disputent-ils au début ?",
"r": "Rien n'était écrit, et chacun se souvenait d'un accord différent."
},
{
"t": "Lire avant de signer",
"h": "Un marchand propose à Tom une pompe magnifique, à essayer un mois. « Signez ici, c'est juste une formalité, et l'offre finit ce soir ! » Tom pose le stylo. Il emporte la feuille et la lit avec Ada. En bas, en petit, il trouve une phrase. Sans lettre de sa part, l'essai devient un abonnement de deux ans. Le marchand n'a pas menti : il a seulement oublié d'en parler. Tom demande qu'on retire cette phrase. Le marchand refuse, alors Tom refuse aussi. Signer, c'est dire : « J'ai lu et je suis d'accord. »",
"i": "Ce qui compte, c'est ce qui est écrit, pas ce qui a été dit en souriant.",
"v": "Cherche cinq choses : prix total, durée, renouvellement, conditions de sortie, pénalités. Un achat en ligne ouvre souvent 14 jours pour changer d'avis. En magasin, ce droit n'existe généralement pas.",
"q": "Quel piège Tom découvre-t-il en bas de la feuille ?",
"r": "L'essai se transforme en abonnement de deux ans s'il n'envoie pas de lettre."
},
{
"t": "Le sommeil, l'atelier de nuit",
"h": "Chaque soir, l'atelier d'Ada ferme ses portes. On croit que plus rien ne s'y passe. En réalité, une équipe de nuit arrive. Elle balaie, répare les outils et range les plans dans les bons tiroirs. Au matin, Ada retrouve tout sans chercher. Une semaine, elle travaille si tard que l'équipe ne peut plus entrer. Les outils traînent, les plans se mélangent, et Ada s'énerve pour un clou. Ton cerveau a lui aussi son équipe de nuit. Pendant ton sommeil, il trie des souvenirs, et ton corps récupère.",
"i": "Dormir n'est pas du temps perdu : c'est le moment où ton cerveau range et ton corps récupère.",
"v": "La plupart des adultes ont besoin de 7 à 9 heures, avec des différences selon les gens. Un lever à heure régulière aide souvent. Si tes nuits restent mauvaises plusieurs semaines, parles-en à un médecin.",
"q": "Que fait l'équipe de nuit dans l'atelier ?",
"r": "Elle nettoie, répare les outils et range les plans."
},
{
"t": "Bien manger et bouger",
"h": "Tom prend soin de son cheval. Il lui donne une nourriture variée, de l'eau, et le fait marcher chaque jour. Mais Tom, lui, grignote debout et passe ses soirées assis. Il s'essouffle dans l'escalier. Malik le taquine : « Tu traites mieux ton cheval que toi ! » Tom ne change pas tout d'un coup. Il ajoute des légumes à sa soupe et marche jusqu'au moulin après le repas. Il ne cherche pas la semaine parfaite. Il cherche une semaine qu'il pourra recommencer. Au printemps, il monte l'escalier sans s'arrêter.",
"i": "De petites habitudes répétées comptent plus qu'un gros effort abandonné au bout de dix jours.",
"v": "L'OMS conseille aux adultes au moins 150 minutes d'activité modérée par semaine, comme la marche rapide. Bouger un peu vaut mieux que rien. Pour manger, le site officiel mangerbouger.fr donne des repères. En cas de maladie, demande conseil à un médecin.",
"q": "Pourquoi Tom choisit-il de petits changements ?",
"r": "Il veut une semaine qu'il pourra recommencer, pas une semaine parfaite."
},
{
"t": "Reconnaître une arnaque",
"h": "Un inconnu frappe chez Léa. Il porte un beau chapeau et une fausse écharpe de la mairie. « Votre four sera saisi ce soir ! Donnez-moi 50 jetons, vite, et n'en parlez à personne. » Le cœur de Léa bat fort. Puis elle remarque trois ficelles. Il joue l'autorité, il la presse et il veut le secret. Elle ferme la porte et marche jusqu'à la vraie mairie. Nora n'a envoyé personne. Léa n'est pas plus maligne qu'une autre. Elle a simplement pris le temps de vérifier par un chemin qu'elle connaissait déjà.",
"i": "Urgence, secret et argent ensemble : arrête tout et vérifie par un autre chemin.",
"v": "Ta banque ne te demandera jamais tes codes. Raccroche, puis appelle le numéro habituel. Transfère un SMS douteux au 33700. En cas d'arnaque, préviens vite ta banque, puis va sur 17cyber.gouv.fr. Être victime n'est pas une honte.",
"q": "Quelles sont les trois ficelles de l'escroc ?",
"r": "La fausse autorité, l'urgence et le secret."
},
{
"t": "Faire valoir tes droits",
"h": "Tom a droit à une aide après la tempête, mais il ne la demande pas. « C'est trop compliqué. » L'aide ne viendra pas toute seule. Malik lui montre sa méthode. D'abord, trouver le bon guichet. Ensuite, apporter les papiers demandés. Puis garder une copie et noter la date. La première réponse est non, sans explication claire. Tom veut abandonner. Malik lui montre une ligne en bas de la lettre : on peut contester, avant une date limite. Tom écrit, joint la preuve qui manquait et obtient son aide.",
"i": "Un droit que tu ne demandes pas reste souvent dans un tiroir, et un premier refus n'est pas toujours la fin.",
"v": "Commence par service-public.gouv.fr, le site officiel gratuit. Les espaces France services aident sur place. Pour un litige avec un service public, le Défenseur des droits est gratuit. Garde une copie de chaque courrier.",
"q": "Que montre Malik en bas de la lettre de refus ?",
"r": "La possibilité de contester avant une date limite."
},
{
"t": "Prendre une grande décision",
"h": "Ada reçoit une offre : diriger un atelier dans une ville lointaine. Un jour, elle veut partir. Le lendemain, elle veut rester. Elle dessine alors deux portes. La première s'ouvre dans les deux sens : on peut revenir. La seconde se referme derrière toi. Pour la première, on peut essayer vite. Pour la seconde, il faut prendre son temps. Ada demande à travailler un mois là-bas avant de vendre sa maison. Elle vient de changer une porte fermée en porte ouverte. Elle écrit aussi pourquoi elle choisit, pour en tirer une leçon plus tard.",
"i": "Plus un choix est difficile à défaire, plus il mérite du temps, des avis et un essai.",
"v": "Avant de choisir, écris trois lignes : ce que j'espère, le pire qui peut arriver, comment je reviens en arrière. Ajoute une troisième option. Dors dessus, puis fixe une date pour trancher.",
"q": "Comment Ada rend-elle sa décision moins risquée ?",
"r": "Elle essaie un mois sur place avant de vendre sa maison."
}
]
},
{
"t": "Le pouvoir",
"d": "États, lois, élections, médias.",
"l": [
{
"t": "Pourquoi il existe un État",
"h": "Un soir, Tom accuse Sam d'avoir déplacé sa clôture. Sans arbitre, Tom appelle ses cousins, Sam appelle les siens, et le plus fort gagne. Le lendemain, les habitants passent un accord. Personne ne se fera plus justice soi-même. Des règles valables pour tous trancheront les disputes. Chacun versera quelques jetons pour payer un juge, des gardes, une route et un puits. Le village vient d'inventer un petit État. Un État, c'est l'organisation qui fixe et applique les règles communes sur un territoire. Lui seul peut contraindre par la force, et seulement selon ces règles.",
"i": "Un État remplace la loi du plus fort par des règles communes, payées et appliquées en commun.",
"v": "Si ton voisin te doit de l'argent, tu ne peux pas entrer chez lui te servir. Tu passes par un juge, puis par un commissaire de justice, l'ancien huissier. C'est plus lent, mais cela protège aussi le plus faible.",
"q": "Que remplace l'État quand deux habitants se disputent ?",
"r": "La loi du plus fort : un juge tranche selon des règles communes."
},
{
"t": "Qui fabrique la loi",
"h": "Le village a des règles, mais qui les écrit ? Réunir 100 personnes chaque matin est impossible. Les habitants choisissent donc dix représentants. Un jour, Nora propose d'interdire les charrettes devant l'école. Les représentants étudient le texte. Malik demande une exception pour les livraisons de Léa. On corrige, puis on vote. La règle est affichée sur la place, et tout le monde doit la suivre, Nora comprise. Une loi suit ce chemin : une proposition, une discussion, des corrections, un vote, puis une publication. Ces corrections portent un nom : des amendements.",
"i": "Une loi est une règle proposée, discutée, corrigée, votée, puis publiée pour s'appliquer à tous.",
"v": "En France, le gouvernement ou les parlementaires proposent les lois, et le Parlement les vote. Tu peux lire gratuitement chaque loi en vigueur sur le site officiel Légifrance. Vérifie-y une règle avant de croire une rumeur.",
"q": "Qu'est-ce qu'un amendement ?",
"r": "Une correction apportée au texte d'une loi pendant la discussion."
},
{
"t": "Pourquoi on partage le pouvoir",
"h": "Imagine que Nora écrive les règles, commande les gardes et juge les habitants. Tom critique une de ses décisions. Le soir même, elle invente une règle contre lui, le fait arrêter et le condamne. Même gentille, Nora aurait trop de pouvoir, et la suivante sera peut-être méchante. Le village sépare donc trois tâches. Des représentants votent la règle : c'est le pouvoir législatif. Nora la fait appliquer : c'est l'exécutif. Une juge indépendante tranche les disputes : c'est le judiciaire. Chacun peut freiner les autres. Personne ne tient tous les outils à la fois.",
"i": "Celui qui écrit la règle ne doit pas être aussi celui qui l'applique et celui qui juge.",
"v": "Montesquieu défend cette idée en 1748 dans « De l'esprit des lois ». En France, un juge peut annuler une décision de ta mairie si elle est illégale. Un habitant peut donc gagner contre l'administration.",
"q": "Quels sont les trois pouvoirs que le village sépare ?",
"r": "Voter la règle, la faire appliquer et juger."
},
{
"t": "Démocratie ou dictature",
"h": "Deux villages organisent un vote. Dans le premier, plusieurs candidats se présentent. Le journal peut les critiquer, et le bulletin est secret. Nora perd. Elle rend les clés et rentre chez elle sans danger. Dans le second, le chef a mis ses rivaux en prison et fermé le journal. Il gagne avec presque toutes les voix. Les deux villages ont voté, mais un seul est une démocratie. La démocratie, c'est le peuple qui peut choisir et renvoyer ses dirigeants. Dans une dictature, le pouvoir échappe à ce contrôle. Entre les deux, il existe des régimes intermédiaires.",
"i": "Voter ne suffit pas : en démocratie, on peut critiquer les dirigeants et les remplacer sans violence.",
"v": "Pour juger un pays, pose quatre questions. L'opposition peut-elle gagner ? Les juges sont-ils libres ? Les journalistes peuvent-ils enquêter ? Le perdant quitte-t-il le pouvoir ? Les réponses comptent plus que le nom officiel du pays.",
"q": "Pourquoi le second village n'est-il pas une démocratie ?",
"r": "Les rivaux sont en prison et le journal est fermé : le choix n'est pas libre."
},
{
"t": "La façon de compter change le gagnant",
"h": "Le village compte cinq quartiers de 20 votants. Deux listes s'affrontent, les Bleus et les Verts. Les Bleus gagnent trois quartiers de justesse, 11 voix contre 9. Les Verts gagnent les deux autres largement, 16 voix contre 4. Au total, les Verts ont 59 voix et les Bleus 41. Si chaque quartier élit un représentant, les Bleus en ont trois et dirigent. Si l'on partage cinq sièges selon le total des voix, les Verts en ont trois. Les votes sont les mêmes, mais le gagnant change. La première règle est majoritaire. La seconde est proportionnelle.",
"i": "Le mode de scrutin, c'est-à-dire la façon de transformer les voix en sièges, pèse sur le résultat.",
"v": "En France, le président est élu au scrutin majoritaire à deux tours. Les députés européens sont élus à la proportionnelle. La première méthode dégage plus souvent un vainqueur net. La seconde représente mieux les petits partis, mais oblige souvent à s'allier.",
"q": "Avec 59 voix sur 100, pourquoi les Verts peuvent-ils perdre ?",
"r": "Leurs voix sont concentrées dans deux quartiers, alors que les Bleus en gagnent trois."
},
{
"t": "Président, gouvernement, Parlement",
"h": "Imagine que le village devienne une petite France. Les habitants élisent Nora présidente pour cinq ans. Elle nomme Ada Première ministre. Ada dirige l'équipe des ministres : c'est le gouvernement, chargé de la vie du pays. En face se trouve le Parlement, formé de l'Assemblée nationale et du Sénat. Il vote les lois et surveille le gouvernement. Les députés peuvent voter la censure, c'est-à-dire renverser Ada, ou lui refuser leur confiance. Elle doit alors partir. De son côté, Nora peut dissoudre l'Assemblée, donc provoquer de nouvelles élections de députés. Chacun tient une corde, et personne ne tire seul.",
"i": "En France, le président est élu, le gouvernement dirige au quotidien et le Parlement vote et surveille.",
"v": "Quand la majorité des députés s'oppose au président, il peut devoir nommer un Premier ministre de l'autre camp. Cela s'appelle une cohabitation. La France l'a vécu à partir de 1986, de 1993 et de 1997.",
"q": "Qui peut obliger le gouvernement à partir ?",
"r": "L'Assemblée nationale, en votant la censure ou en refusant sa confiance."
},
{
"t": "Gauche et droite, deux familles d'idées",
"h": "Le village a 100 jetons d'avance. Que faire ? Malik propose une cantine gratuite, pour que chaque enfant parte avec les mêmes chances. Léa propose de baisser les impôts, pour que chacun choisisse et que les artisans investissent. Souvent, la gauche insiste sur l'égalité et la protection collective. Souvent, la droite insiste sur la liberté d'entreprendre, l'ordre et la responsabilité de chacun. Tous deux veulent un village qui va bien, mais ils ne classent pas les priorités pareil. Ces familles contiennent beaucoup de nuances. Une personne peut pencher à gauche sur un sujet et à droite sur un autre.",
"i": "Gauche et droite sont deux façons de classer les priorités, pas deux catégories de bonnes ou mauvaises personnes.",
"v": "Les mots viennent de 1789. À l'Assemblée, les partisans d'un fort pouvoir du roi se plaçaient à droite, les autres à gauche. Exerce-toi à résumer l'avis opposé au tien sans le caricaturer.",
"q": "Pourquoi Malik et Léa ne sont-ils pas d'accord ?",
"r": "Ils ne placent pas les mêmes priorités en premier pour utiliser les 100 jetons."
},
{
"t": "Le panneau qui choisit de quoi on parle",
"h": "Sur la place, Malik tient un panneau avec seulement trois affiches. Cette semaine, il met deux vols de poules et une dispute. Aussitôt, tout le village ne parle plus que de vols. Pourtant, il n'y a pas plus de vols qu'avant. Et personne ne parle du puits, dont l'eau baisse chaque mois. Malik n'a pas menti. Il a dû choisir, car la place manque. Les médias fonctionnent ainsi. Ils influencent surtout les sujets auxquels nous pensons. Sur un téléphone, un programme fait aussi un tri. Il met souvent en avant ce qui te fait réagir.",
"i": "Un média peut dire vrai et influencer quand même, par ce qu'il choisit de montrer ou de taire.",
"v": "Devant une information qui te met en colère, fais trois gestes. Cherche la source d'origine. Lis le même fait dans un second média, d'une autre sensibilité. Demande-toi enfin si ce cas est fréquent ou exceptionnel.",
"q": "Malik a-t-il menti aux habitants ?",
"r": "Non, mais ses choix d'affiches ont orienté les conversations."
},
{
"t": "Ceux qui viennent parler aux décideurs",
"h": "Le village veut limiter le bruit des moulins. Le lendemain, le propriétaire des moulins rend visite aux dix représentants. Il explique que la règle coûterait trois emplois. Son information est utile, mais elle sert aussi son intérêt. Les voisins qui dorment mal, eux, ne sont pas venus. Ils sont dispersés et travaillent. Le propriétaire fait du lobbying : il cherche à influencer une décision publique. Une association de malades ou un syndicat peut en faire aussi. Convaincre est permis. Offrir un cadeau en échange d'un vote, c'est de la corruption, et c'est interdit.",
"i": "Le lobbying est légal et peut informer, mais il devient un problème quand on n'entend qu'un seul camp.",
"v": "En France, beaucoup de représentants d'intérêts doivent s'inscrire dans un répertoire public, tenu par la Haute Autorité pour la transparence de la vie publique. Tu peux y chercher le nom d'une entreprise ou d'une association.",
"q": "Quelle différence y a-t-il entre lobbying et corruption ?",
"r": "Le lobbying cherche à convaincre, la corruption achète une décision."
},
{
"t": "L'Union européenne, un accord entre voisins",
"h": "Vingt-sept villages voisins se sont longtemps battus. Ils décident de commercer librement et d'écrire ensemble certaines règles. Chaque village garde sa mairie, son école et ses gardes. Mais un jouet dangereux interdit chez l'un doit l'être chez tous. Une équipe commune propose les règles : c'est la Commission. Pour la plupart d'entre elles, deux groupes votent ensuite. Le Parlement européen est élu par les habitants. Le Conseil réunit un ministre de chaque pays. Ensemble, les villages pèsent plus lourd face aux grands. En échange, chacun accepte de ne plus décider seul sur certains sujets.",
"i": "Dans l'Union européenne, des pays décident ensemble de certaines règles pour peser plus, en renonçant à décider seuls.",
"v": "Dans un autre pays de l'Union, tu utilises normalement ton forfait mobile sans supplément, dans certaines limites. C'est une règle européenne. Quand on dit « Bruxelles décide », souviens-toi que des ministres nationaux et des députés élus ont généralement voté.",
"q": "Qui vote la plupart des règles européennes ?",
"r": "Le Parlement européen, élu, et le Conseil, formé de ministres des pays."
}
]
},
{
"t": "Le monde",
"d": "Guerres, alliances, énergie, commerce.",
"l": [
{
"t": "Une frontière est un accord",
"h": "Entre le champ de Tom et le village voisin coule un ruisseau. Un jour, les deux villages décident que ce sera la limite. Rien ne change dans l'eau. Pourtant, d'un côté, on suit les règles de Nora, et de l'autre celles du voisin. Une frontière est donc une ligne inventée par les humains, même quand elle suit une rivière. Elle tient parce que chacun la reconnaît. Si le voisin cesse de la reconnaître, les ennuis commencent. Un pays, c'est ainsi un territoire, une population et un pouvoir qui la gouverne. Les autres pays peuvent ensuite le reconnaître officiellement.",
"i": "Une frontière n'est pas naturelle : c'est une limite décidée par des humains et reconnue par les voisins.",
"v": "Le Kosovo a déclaré son indépendance en 2008. La France et de nombreux pays le reconnaissent, mais pas la Serbie. Devant une carte, demande-toi donc qui l'a dessinée et qui accepte ses lignes.",
"q": "Qu'est-ce qui fait tenir une frontière ?",
"r": "Le fait que chacun la reconnaisse."
},
{
"t": "Pourquoi des pays se font la guerre",
"h": "Deux villages se partagent une source. L'été est sec, et chacun craint de manquer d'eau. Le premier achète des bâtons, « juste pour se défendre ». Le second a peur et en achète davantage. Un chef promet alors à ses habitants de reprendre un vieux champ perdu. Un matin, une bagarre éclate et tout s'embrase. Quelle est la cause ? L'eau, la peur, le vieux champ, le chef ? Un peu de tout. Les guerres mêlent souvent territoire, ressources, peur, idées et ambition. Mais rien n'est automatique. À la fin, des dirigeants choisissent d'attaquer, et ils en sont responsables.",
"i": "Une guerre a presque toujours plusieurs causes, mais elle commence par des décisions humaines.",
"v": "En 1914, l'assassinat d'un archiduc à Sarajevo déclenche la crise. Mais les rivalités, les armements et les alliances existaient déjà. Devant un conflit, sépare toujours l'étincelle des causes anciennes. Expliquer une guerre ne veut pas dire l'excuser.",
"q": "Pourquoi le second village achète-t-il davantage de bâtons ?",
"r": "Il a peur des bâtons du premier, même achetés pour se défendre."
},
{
"t": "Les alliances, une promesse de secours",
"h": "Un petit village craint son grand voisin. Seul, il ne fait pas le poids. Il signe donc un pacte avec dix autres villages : si l'un est attaqué, tous l'aident. Le grand voisin réfléchit désormais à deux fois. Décourager une attaque avant qu'elle commence s'appelle la dissuasion. L'OTAN fonctionne sur ce principe depuis 1949. Elle réunit des pays d'Europe et d'Amérique du Nord. Mais un pacte a deux faces. Il protège ses membres, et il peut inquiéter ceux qui restent dehors. Il peut aussi entraîner plusieurs pays dans la querelle d'un seul.",
"i": "Une alliance décourage l'attaque par une promesse d'aide, à condition que les autres croient à cette promesse.",
"v": "L'article 5 de l'OTAN dit qu'une attaque contre un membre est considérée comme une attaque contre tous. Chaque pays choisit cependant l'aide qu'il juge nécessaire. Cet article a été invoqué pour la première fois après le 11 septembre 2001.",
"q": "Que veut dire dissuader ?",
"r": "Décourager quelqu'un d'attaquer avant qu'il commence."
},
{
"t": "L'ONU, une salle commune sans armée à elle",
"h": "Après une guerre terrible, tous les villages construisent une grande salle commune. Chacun y a une chaise et une voix. On s'y parle, on y organise des secours, on y écrit des règles. Mais la salle n'a pas ses propres soldats. Elle doit demander aux villages d'en prêter. De plus, cinq grands villages ont un droit spécial : un seul « non » bloque les décisions les plus fortes. L'ONU, créée en 1945, ressemble à cette salle. Les cinq pays sont les États-Unis, la Russie, la Chine, la France et le Royaume-Uni. Leur « non » s'appelle le veto.",
"i": "L'ONU n'est pas un gouvernement du monde : elle peut surtout ce que ses États membres acceptent.",
"v": "L'ONU ne se résume pas à ses blocages. Le Programme alimentaire mondial nourrit des populations en crise. L'UNICEF aide des enfants. Le Haut-Commissariat aux réfugiés protège des personnes qui ont fui leur pays.",
"q": "Pourquoi l'ONU est-elle parfois bloquée ?",
"r": "Un seul des cinq pays permanents peut dire non aux décisions les plus fortes."
},
{
"t": "Celui qui tient le robinet d'énergie",
"h": "Au village, une seule famille possède le puits de pétrole. Le tracteur de Tom, le four de Léa et la charrette du médecin en dépendent. Un jour, la famille livre moins. Personne ne peut changer de moteur en une nuit. Les habitants acceptent donc de payer beaucoup plus cher. Puis tout augmente, car il faut de l'énergie pour cuire, chauffer et transporter. Vendre une chose difficile à remplacer donne donc du pouvoir. Mais ce pouvoir a une limite. Si la famille exagère, Ada construira un moulin, et le village économisera. Le vendeur a aussi besoin de ses clients.",
"i": "Une énergie difficile à remplacer donne du pouvoir au vendeur, jusqu'à ce que les acheteurs trouvent une autre solution.",
"v": "En 1973, des pays arabes producteurs réduisent leurs livraisons pendant un conflit au Proche-Orient. En quelques mois, le prix du pétrole est à peu près multiplié par quatre. La France accélère ensuite son programme de centrales nucléaires.",
"q": "Pourquoi les habitants paient-ils plus cher au début ?",
"r": "Ils ne peuvent pas remplacer le pétrole en une nuit."
},
{
"t": "Pourquoi les pays échangent",
"h": "Tom sait cultiver, et Léa sait faire du pain. S'ils faisaient tout eux-mêmes, Tom raterait son pain et Léa raterait son blé. Chacun fait donc ce qu'il réussit le mieux, puis ils échangent. Le village entier y gagne. Les pays font pareil avec le café, les avions ou les téléphones. Mais deux problèmes apparaissent. Si un village voisin vend du pain moins cher, les clients économisent, et Léa peut perdre son travail. Et si le voisin ferme la route, il n'y a plus de pain. L'échange crée donc de la richesse, des perdants et de la dépendance.",
"i": "Le commerce peut enrichir l'ensemble d'un pays, sans enrichir chacun de ses habitants.",
"v": "Plus de 80 % du volume des marchandises échangées dans le monde voyage par la mer. Un canal ou un détroit bloqué peut donc retarder des produits dans tes magasins. Regarde l'étiquette de tes vêtements pour voir ce voyage.",
"q": "Quels sont les deux problèmes créés par l'échange ?",
"r": "Certains perdent leur travail, et on devient dépendant des autres."
},
{
"t": "Les sanctions, punir sans tirer",
"h": "Un village a envahi le champ de son voisin. Les autres ne veulent pas se battre, mais ils refusent de laisser faire. Ils cessent alors de lui vendre des outils et d'acheter son blé. Sam bloque aussi les jetons de son chef à la banque. Ce sont des sanctions. Elles visent à rendre la faute coûteuse. Mais le village puni cherche d'autres clients, parfois avec succès. Ses habitants les plus pauvres peuvent souffrir avant son chef. Et ceux qui sanctionnent perdent eux aussi un vendeur. Plus les villages agissent ensemble, plus la pression est forte.",
"i": "Une sanction rend une conduite plus coûteuse, mais elle ne garantit pas que le pays visé change d'avis.",
"v": "Dans les années 1980, de nombreux pays ont sanctionné l'Afrique du Sud, qui imposait l'apartheid, un régime de séparation raciale. Ce régime a pris fin au début des années 1990. Le poids exact des sanctions reste discuté.",
"q": "Comment le village puni peut-il contourner la sanction ?",
"r": "En trouvant d'autres clients et d'autres vendeurs."
},
{
"t": "États-Unis et Chine, rivaux et clients",
"h": "Le village a deux très grandes boutiques. La première domine depuis longtemps. La seconde a grandi très vite. Chacune veut les meilleures machines, les meilleurs emplacements et le plus d'amis. Elles se surveillent et se méfient. Pourtant, la première achète beaucoup d'objets à la seconde, qui a besoin de cette cliente. Si l'une s'écroule, l'autre souffre aussi. Les États-Unis et la Chine vivent cette situation. Ils rivalisent pour les techniques, le commerce, les armées et l'influence. Les autres pays doivent souvent choisir avec prudence. Beaucoup essaient de travailler avec les deux.",
"i": "Deux puissances peuvent dépendre l'une de l'autre et rivaliser en même temps.",
"v": "Qui est la première économie du monde ? En dollars, ce sont les États-Unis. Si l'on tient compte des prix dans chaque pays, c'est la Chine. Avant de comparer deux pays, demande donc toujours comment on a compté.",
"q": "Pourquoi les deux boutiques ne se fâchent-elles pas complètement ?",
"r": "Chacune a besoin de l'autre pour vendre ou acheter."
},
{
"t": "Pourquoi des gens quittent leur pays",
"h": "Trois personnes arrivent au village. La première vient travailler, car Tom manque de bras. La deuxième rejoint son mari. La troisième a fui des soldats qui menaçaient sa famille. On les appelle toutes migrantes, mais leurs raisons diffèrent. Souvent, plusieurs raisons se mélangent. Partir coûte cher : il faut de l'argent, des contacts et du courage. Les plus pauvres restent donc souvent près de chez eux. Le village débat ensuite. Certains voient des bras et des idées en plus. D'autres s'inquiètent des logements, de l'école ou des règles communes. Ce débat a besoin de faits précis.",
"i": "Le mot migrant réunit des situations très différentes : travail, famille, études ou fuite devant un danger.",
"v": "Selon l'ONU, environ 3,7 % des habitants du monde vivaient hors de leur pays de naissance en 2024. Un réfugié fuit une persécution ou un grave danger et reçoit une protection. Un demandeur d'asile attend encore la réponse.",
"q": "Pourquoi les plus pauvres partent-ils rarement très loin ?",
"r": "Partir loin coûte cher et demande des contacts."
},
{
"t": "Le climat, un problème de pot commun",
"h": "Dix villages pêchent dans le même lac, et les poissons diminuent. Chacun sait qu'il faut pêcher moins. Mais chacun pense : « Si je me prive seul, les autres en profiteront. » Alors personne ne ralentit. Les villages riches ont beaucoup pêché autrefois. Les plus pauvres demandent donc une part plus juste. Le climat pose le même problème. Les gaz rejetés par un pays réchauffent la planète entière. Aucun État n'est au-dessus des autres pour commander. Il faut donc négocier des objectifs, vérifier les efforts et parler d'argent. C'est lent, mais aucun pays ne peut régler le problème seul.",
"i": "Le climat est difficile à négocier, car chacun paie son effort alors que tous en partagent le bénéfice.",
"v": "L'accord de Paris, adopté en 2015, vise à contenir le réchauffement nettement en dessous de 2 °C, et si possible à 1,5 °C, par rapport au XIXe siècle. Chaque pays annonce son propre objectif et doit le renouveler tous les cinq ans. Aucune amende n'est prévue s'il le manque.",
"q": "Pourquoi aucun village ne veut-il pêcher moins tout seul ?",
"r": "Il ferait l'effort, et les autres en profiteraient."
}
]
},
{
"t": "L'histoire",
"d": "Comment on en est arrivés là.",
"l": [
{
"t": "Quand les humains se sont mis à semer",
"h": "Pendant très longtemps, les ancêtres de Tom ont chassé, pêché et cueilli. Ils se déplaçaient avec la nourriture. Puis, il y a plus de 10 000 ans, des groupes du Proche-Orient commencent à semer des céréales. Plus tard, d'autres régions, comme la Chine et le Mexique, inventent aussi leur agriculture. Il faut surveiller le champ, donc rester. On bâtit des maisons et on garde du grain. Avec des réserves, certains peuvent devenir potiers, prêtres ou chefs. Mais il faut aussi travailler dur, et les maladies circulent mieux entre voisins. Le changement prend des milliers d'années. Personne ne l'a décidé en un jour.",
"i": "En produisant des réserves, l'agriculture a permis des villages plus grands, des métiers différents et de nouvelles inégalités.",
"v": "Regarde ton assiette. Le blé vient du Proche-Orient, le riz a été cultivé très tôt en Chine et le maïs vient du Mexique. Ton repas ordinaire réunit des inventions de paysans vieilles de plusieurs millénaires.",
"q": "Pourquoi semer oblige-t-il à rester sur place ?",
"r": "Il faut surveiller le champ et garder les récoltes."
},
{
"t": "L'écriture est née pour compter",
"h": "Tom confie douze sacs de grain au grenier du village. Un mois plus tard, le gardien jure qu'il y en avait dix. Dans un petit groupe, la mémoire suffit. Dans une ville de milliers d'habitants, elle ne suffit plus. Vers 3300 avant notre ère, en Mésopotamie, dans l'Irak actuel, des gens tracent des signes dans l'argile. Ils notent surtout du grain, des bêtes et des rations. L'écriture commence donc un peu comme un carnet de comptes. Plus tard, elle garde aussi des lois, des lettres et des poèmes. Une parole peut alors voyager sans la personne qui l'a dite.",
"i": "L'écriture est une mémoire posée hors de la tête, que d'autres peuvent vérifier et transmettre.",
"v": "Fais comme les premiers scribes : après un accord important, envoie un court message qui résume qui fait quoi et pour quand. Tu évites ainsi la dispute des dix ou douze sacs.",
"q": "Que notait-on surtout au début de l'écriture ?",
"r": "Des comptes : du grain, des bêtes et des rations."
},
{
"t": "Athènes, Rome et la question du citoyen",
"h": "À Athènes, il y a environ 2 500 ans, des citoyens se réunissent et votent directement les lois. Imagine Nora qui consulte tout le village sur la place. Mais regarde qui manque : les femmes, les esclaves et les étrangers n'ont pas le droit de voter. La majorité des habitants reste donc dehors. Rome suit un autre chemin. Elle est d'abord une république, dominée par de riches familles, puis un empire dirigé par un empereur. Elle étend peu à peu la citoyenneté à des peuples conquis. Ces deux mondes nous laissent une grande question : qui fait partie du « nous » ?",
"i": "Depuis l'Antiquité, la politique tourne autour d'une question : qui compte comme citoyen, avec quels droits ?",
"v": "En 212, l'empereur Caracalla donne la citoyenneté romaine à presque tous les hommes et femmes libres de l'Empire. Aujourd'hui, devant chaque règle, demande-toi qui décide, qui est concerné et qui n'a pas la parole.",
"q": "Qui ne pouvait pas voter à Athènes ?",
"r": "Les femmes, les esclaves et les étrangers."
},
{
"t": "Le Moyen Âge, protection contre obligations",
"h": "En Occident, l'Empire romain s'effondre au Ve siècle. Le Moyen Âge dure ensuite environ mille ans. Beaucoup de pouvoirs deviennent locaux. Imagine Tom sans police ni grande armée pour le défendre. Un seigneur lui offre sa protection et une terre à cultiver. En échange, Tom lui donne une part de ses récoltes et des jours de travail. L'échange n'est pas égal, car le seigneur a les armes et rend souvent la justice. L'Église rythme aussi la vie du village. Pourtant, cette époque n'est pas immobile. Des villes grandissent, des universités ouvrent, des rois renforcent peu à peu leur autorité.",
"i": "Au Moyen Âge, beaucoup de paysans vivent sous un seigneur qui protège, mais aussi qui commande et prélève.",
"v": "On entend souvent que le Moyen Âge croyait la Terre plate. C'est faux pour les savants : ils la savaient ronde, comme les Grecs avant eux. Méfie-toi des époques résumées en un seul mot, comme « obscure ».",
"q": "Que donne Tom au seigneur en échange de sa protection ?",
"r": "Une part de ses récoltes et des jours de travail."
},
{
"t": "L'imprimerie, une idée copiée mille fois",
"h": "Malik possède un seul livre. Pour en offrir un second, il doit le recopier à la main pendant des mois. Ada lui montre alors de petites lettres en métal. On les range, on les encre, on presse la feuille. La même page sort des centaines de fois. Vers 1450, Gutenberg met au point ce système à Mayence, en Allemagne. L'Asie imprimait déjà depuis longtemps, et la Corée utilisait déjà des caractères en métal. En Europe, les livres deviennent moins chers et plus nombreux. Les idées circulent plus vite. Les erreurs et les appels à la haine aussi.",
"i": "Quand copier devient facile, les idées justes voyagent plus vite, et les fausses aussi.",
"v": "Dès 1517, les textes de Luther contre certaines pratiques de l'Église se répandent grâce à l'imprimerie. Internet pose une question voisine. Avant de partager un texte, rappelle-toi qu'une chose copiée mille fois n'est pas mille fois plus vraie.",
"q": "Pourquoi les livres deviennent-ils moins chers ?",
"r": "Une même page peut être imprimée des centaines de fois au lieu d'être recopiée à la main."
},
{
"t": "Les grands voyages et l'esclavage",
"h": "Chez Léa, le sucre semble banal. Son histoire est terrible. À partir de 1492, des Européens conquièrent les Amériques. Les violences et des maladies venues d'Europe tuent une très grande part des habitants. Les colons veulent ensuite des bras pour le sucre, le coton et le tabac. Des marchands européens achètent des captifs en Afrique, souvent à des intermédiaires africains. Environ 12,5 millions de personnes sont embarquées de force vers les Amériques. Près de deux millions meurent pendant la traversée. Les survivants et leurs enfants sont traités comme des biens. Des idées racistes servent à justifier ce crime.",
"i": "Une part de la richesse de l'Europe et des Amériques a été produite par des êtres humains réduits en esclavage.",
"v": "La France abolit l'esclavage en 1794, le rétablit en 1802, puis l'abolit définitivement en 1848. Depuis 2001, une loi reconnaît la traite et l'esclavage comme crime contre l'humanité. Nantes et Bordeaux gardent des traces de ce commerce.",
"q": "Pourquoi des captifs africains sont-ils emmenés aux Amériques ?",
"r": "Pour y être forcés de travailler, notamment dans le sucre, le coton et le tabac."
},
{
"t": "1789, le roi n'est plus au-dessus de tout",
"h": "Imagine un village où Tom paie de lourds impôts, tandis que les plus puissants en évitent beaucoup. Les caisses sont vides et le pain est cher. En 1789, la France vit cette crise. Le roi Louis XVI réunit des représentants pour trouver de l'argent. Mais ils réclament aussi de nouvelles règles. En août, ils abolissent des privilèges, puis déclarent les hommes « libres et égaux en droits ». Le pouvoir doit désormais venir de la nation. La suite est agitée : guerre, roi exécuté, milliers de condamnés à mort pendant la Terreur. Les femmes, elles, restent privées du droit de vote.",
"i": "La Révolution affirme que le pouvoir vient de la nation et que les droits ne dépendent pas de la naissance.",
"v": "La Déclaration des droits de l'homme et du citoyen du 26 août 1789 a toujours une valeur juridique en France. Une loi peut être rejetée si elle la contredit. Les Françaises obtiennent le droit de vote en 1944.",
"q": "Pourquoi le roi réunit-il des représentants en 1789 ?",
"r": "Les caisses sont vides et il cherche de l'argent."
},
{
"t": "La machine à vapeur change la vie",
"h": "Dans son atelier, un tisserand du village fabrique une pièce de tissu par semaine, à son rythme. Puis Ada installe une machine. L'usine voisine produit bien plus et vend moins cher. Le tisserand ferme son atelier et devient ouvrier. Une cloche règle maintenant ses journées. Ce changement commence en Grande-Bretagne au XVIIIe siècle. Le charbon et la vapeur font tourner les machines, puis les trains. Les villes grossissent vite. Au début, beaucoup d'ouvriers vivent mal, et des enfants travaillent. Peu à peu, la production, les luttes sociales et les lois améliorent le niveau de vie. La fumée du charbon, elle, s'accumule.",
"i": "La machine multiplie la production, mais le partage des gains dépend aussi des règles et des rapports de force.",
"v": "En 1841, une loi française interdit le travail des enfants de moins de huit ans dans les usines à machines et les ateliers de plus de vingt ouvriers. Elle est mal appliquée, mais ouvre la voie. Devant une nouvelle machine, demande-toi qui gagne, qui perd et qui décide.",
"q": "Pourquoi le tisserand ferme-t-il son atelier ?",
"r": "L'usine produit davantage et vend moins cher."
},
{
"t": "Les guerres mondiales et la Shoah",
"h": "Devant le monument du village, Malik lit aux élèves les noms des morts de 1914 à 1918. Cette guerre a tué environ dix millions de soldats. En 1939, l'Allemagne d'Hitler envahit la Pologne. Une seconde guerre mondiale commence. Elle fait des dizaines de millions de morts, dont une majorité de civils. Pendant cette guerre, les nazis et leurs complices assassinent environ six millions de Juifs, hommes, femmes et enfants. Ils veulent détruire un peuple entier : c'est un génocide, appelé la Shoah. Ils tuent aussi massivement des Roms et des personnes handicapées. Malik se tait, puis relit un prénom.",
"i": "Un État moderne a organisé l'assassinat de millions de personnes, avec l'aide ou le silence de beaucoup d'autres.",
"v": "Les 16 et 17 juillet 1942, à la demande des occupants allemands, la police française arrête près de 13 000 Juifs à Paris et en banlieue. Environ 4 000 sont des enfants. En 1995, le président Chirac reconnaît la responsabilité française.",
"q": "Qu'est-ce qu'un génocide ?",
"r": "Un crime qui vise à détruire un peuple entier."
},
{
"t": "Deux blocs et des peuples qui se libèrent",
"h": "Après 1945, deux géants dominent, les États-Unis et l'Union soviétique. Imagine deux grandes fermes qui veulent chacune organiser tout le pays à leur façon. L'une défend le marché et les élections libres. L'autre défend une économie d'État sous un parti unique. Leurs armes nucléaires rendent un affrontement direct trop dangereux. Elles se combattent donc ailleurs, en soutenant des camps opposés, comme en Corée. C'est la guerre froide. Au même moment, des peuples colonisés réclament le droit de se gouverner. L'Inde devient indépendante en 1947, l'Algérie en 1962 après une longue guerre. Les deux géants cherchent souvent à les attirer.",
"i": "Après 1945, le monde se divise en deux camps pendant que les peuples colonisés conquièrent leur indépendance.",
"v": "En 1960, dix-sept pays d'Afrique deviennent indépendants, dont quatorze étaient administrés par la France. L'Union soviétique disparaît en 1991. Quand tu étudies un conflit récent, cherche s'il plonge ses racines dans ces deux histoires.",
"q": "Pourquoi les deux géants évitent-ils de se battre directement ?",
"r": "Leurs armes nucléaires rendraient l'affrontement trop dangereux."
}
]
},
{
"t": "Les gens",
"d": "Pourquoi on pense et agit ainsi.",
"l": [
{
"t": "On voit ce qu'on croit",
"h": "Tom est sûr que Sam le banquier est radin. Lundi, Sam refuse un prêt. Tom se dit : « Voilà la preuve. » Mardi, Sam offre du pain à un voisin. Tom ne le remarque même pas. Mercredi, Sam compte ses jetons. Encore une preuve ! En trois jours, Tom a gardé deux scènes et oublié la troisième. Son idée agit comme un tamis : elle retient ce qui lui ressemble. Le reste passe à travers. Ce tri a un nom : le biais de confirmation. Un biais est une erreur que l'esprit répète souvent, sans s'en rendre compte.",
"i": "Ton cerveau remarque surtout ce qui confirme ce que tu crois déjà.",
"v": "En 1951, un match brutal oppose deux universités américaines, Princeton et Dartmouth. Des étudiants des deux camps regardent ensuite le même film. Ceux de Princeton voient environ deux fois plus de fautes de Dartmouth que ceux de Dartmouth. Demande-toi donc : « Qu'est-ce que je n'ai pas voulu voir ? »",
"q": "Pourquoi Tom oublie-t-il le pain offert par Sam ?",
"r": "Parce que ce geste ne colle pas avec son idée que Sam est radin."
},
{
"t": "Juger une personne trop vite",
"h": "Malik arrive en retard à la réunion et ne salue personne. « Quel malpoli », pense Nora. La semaine suivante, Nora arrive en retard à son tour. Cette fois, elle pense : « La route était inondée. » Pour elle-même, Nora regarde la situation. Pour Malik, elle a accusé le caractère. Le soir, elle apprend qu'il venait de soigner un élève blessé. Elle avait vu dix secondes et inventé tout le reste. C'est normal : on voit le geste des autres, rarement leur matinée. Et une fois l'étiquette collée, le tamis de la leçon précédente cherche des preuves.",
"i": "Avant d'accuser le caractère de quelqu'un, cherche ce qui a pu lui arriver.",
"v": "Dans une étude de 2006, un visage montré un dixième de seconde suffisait pour se faire un avis. Rapide ne veut pas dire juste. Devant un message sec, imagine trois explications possibles avant de répondre.",
"q": "Quelle différence Nora fait-elle entre son retard et celui de Malik ?",
"r": "Elle explique le sien par la situation, et celui de Malik par son caractère."
},
{
"t": "L'émotion est une alarme",
"h": "Une cloche sonne au village. Elle peut annoncer un feu, mais aussi un chat coincé dans la corde. Que fait Nora ? Elle ne coupe pas la cloche. Elle ne vide pas non plus le village. Elle va voir. Une émotion marche un peu pareil. La peur dit : « Attention, danger possible. » La colère dit : « Quelque chose te semble injuste. » La tristesse dit souvent : « Tu as perdu quelque chose. » L'alarme est réelle, mais elle peut se tromper de cause. Ton travail est de l'écouter, puis de vérifier. Ni l'étouffer, ni lui obéir les yeux fermés.",
"i": "Une émotion est une information à vérifier, pas un ordre à suivre.",
"v": "Mets un mot précis dessus : « Je suis vexé », plutôt que « Ça ne va pas ». Des études suggèrent que nommer une émotion aide à la calmer un peu. Si tu es furieux, écris ton message, mais envoie-le demain.",
"q": "Que doit faire Nora quand la cloche sonne ?",
"r": "Aller vérifier la cause, sans ignorer la cloche ni paniquer."
},
{
"t": "Perdre fait plus mal",
"h": "Sam propose un jeu à Tom. Il lance une pièce. Face, Tom gagne 10 jetons. Pile, il en perd 10. Les chances sont égales, pourtant Tom refuse. Perdre 10 jetons lui ferait plus de peine que les gagner ne lui ferait plaisir. Cette peur le suit partout. Il garde une vieille charrue qui casse chaque mois, car la vendre serait « perdre ». Pourtant, s'il ne l'avait pas, il ne l'achèterait jamais. L'alarme de la perte sonne plus fort que la cloche du gain. Elle protège parfois, mais elle peut aussi bloquer.",
"i": "On craint souvent de perdre plus qu'on n'espère gagner, et cela peut nous figer.",
"v": "Une grande étude de 2020, menée dans 19 pays, a globalement confirmé la théorie dont vient cette idée. Mais des chercheurs contestent l'effet pour les petites sommes. Question utile avant de garder un objet ou un abonnement : « Si je ne l'avais pas, est-ce que je le prendrais ? »",
"q": "Pourquoi Tom garde-t-il sa vieille charrue ?",
"r": "Parce que s'en séparer lui semble une perte, même si elle ne lui sert plus bien."
},
{
"t": "Suivre le groupe",
"h": "Malik montre deux bâtons. Celui de gauche est plus long, c'est net. Mais il a fait un pacte avec neuf villageois. Un par un, ils répondent : « Le droit est plus long. » Léa passe en dernier. Elle voit bien la vérité, et pourtant elle hésite. Soit neuf personnes se trompent, soit c'est elle. Et puis, avoir l'air bizarre fait peur. Perdre sa place dans le groupe est aussi une perte. Suivre les autres n'est pas toujours bête : si tout le monde court, courir peut te sauver. Mais neuf voix qui se copient ne valent qu'une seule voix.",
"i": "Beaucoup de gens d'accord, ce n'est pas une preuve s'ils se copient entre eux.",
"v": "Le psychologue Solomon Asch a fait ce test avec des lignes, dans les années 1950. Une version suisse de 2023 retrouve environ un tiers de réponses fausses. L'effet semble donc solide, mais la majorité des réponses restaient justes. En réunion, écris ton avis avant d'entendre les autres.",
"q": "Pourquoi neuf voix peuvent-elles valoir une seule voix ?",
"r": "Parce que les gens peuvent simplement se copier au lieu de vérifier chacun de leur côté."
},
{
"t": "Obéir sans réfléchir",
"h": "Un homme arrive avec un grand manteau et un badge. « Ordre de la région, dit-il. Fermez le puits. » Tom ferme le puits. Les voisins ont soif, et cela le gêne. Mais il se dit : « Ce n'est pas moi qui décide. » Ici, ce n'est plus le groupe qui pousse, c'est un chef. Obéir est souvent utile : quand un pompier dit de sortir, on sort. Le danger commence quand on range sa conscience dans la poche du chef. Ada, elle, pose trois questions : « Qui êtes-vous ? Pourquoi ? Et si on se trompe ? »",
"i": "Un ordre explique ton geste, mais il ne pense pas à ta place.",
"v": "Dans les années 1960, Stanley Milgram a vu beaucoup de gens infliger de fausses décharges électriques sur ordre. Ils les croyaient vraies, en principe. L'expérience est très critiquée : consignes mal respectées, participants qui doutaient, stress imposé. Retiens la question, pas un pourcentage magique.",
"q": "Quel est le danger quand Tom dit : « Ce n'est pas moi qui décide » ?",
"r": "Il arrête de réfléchir aux conséquences de son propre geste."
},
{
"t": "D'où vient l'envie d'agir",
"h": "Ada fabrique des moulins à vent pour s'amuser. Nora, ravie, lui promet un jeton par moulin. Au début, Ada en fait plus. Puis Nora arrête de payer. Ada regarde ses outils et soupire : « Sans jeton, à quoi bon ? » Le jeu était devenu un travail. L'envie peut venir du dehors : une récompense, une punition, un ordre. Elle peut aussi venir du dedans : choisir, progresser, se sentir utile aux autres. Le jeton n'est pas mauvais, et Léa a besoin d'être payée pour son pain. Mais il remplace mal le goût de faire.",
"i": "L'envie qui dure vient surtout de choisir, de progresser et de se sentir utile.",
"v": "En 1973, des enfants à qui on promettait un prix pour dessiner ont ensuite moins dessiné d'eux-mêmes. Les chercheurs débattent encore de la force de cet effet. Pour apprendre, choisis un sujet qui te plaît et note un petit progrès par jour.",
"q": "Pourquoi Ada n'a-t-elle plus envie de faire des moulins ?",
"r": "Le plaisir du dedans a été remplacé par le jeton, puis le jeton a disparu."
},
{
"t": "Une habitude est un sentier",
"h": "Entre la maison de Tom et la rivière, il y a un champ d'herbes hautes. Le premier jour, passer est pénible. Le deuxième, un peu moins. Après des semaines, un sentier apparaît, et Tom le suit sans y penser. Une habitude se creuse ainsi : même moment, même geste, encore et encore. L'envie, elle, va et vient comme le vent. Le sentier reste, même les jours sans envie. Pour quitter un mauvais sentier, Tom y pose des branches et en ouvre un autre à côté. Il ne compte pas seulement sur sa volonté.",
"i": "Répète un petit geste au même moment : il finira par demander moins d'effort.",
"v": "Une étude de 2010 a trouvé un repère d'environ 66 jours, avec d'énormes écarts : de 18 à plus de 200 jours selon les gens. Le chiffre de « 21 jours » n'est donc pas une règle. Rater un jour ne gâchait pas tout. Exemple : après le café, lis une seule leçon.",
"q": "Pourquoi l'habitude aide-t-elle les jours sans envie ?",
"r": "Parce que le geste est devenu presque automatique et demande moins d'effort."
},
{
"t": "La confiance se construit",
"h": "Tom demande à Léa : « Prête-moi ta charrette. » Léa hésite, puis lui prête d'abord un panier. Tom le rend propre, le soir même. La fois suivante, elle prête la brouette. Un mois plus tard, la charrette. La confiance ressemble à un pont construit planche par planche. Chaque promesse tenue ajoute une planche. Un mensonge peut en casser dix d'un coup. Faire confiance à tout le monde est risqué. Ne faire confiance à personne coûte cher aussi : il faudrait tout faire seul. Léa choisit donc un petit risque, regarde, puis avance.",
"i": "La confiance grandit par petites promesses tenues, et le risque doit suivre pas à pas.",
"v": "Des chercheurs ont remis plus de 17 000 portefeuilles « perdus » à l'accueil de banques, de musées ou d'hôtels, dans 40 pays. Environ 40 % des portefeuilles sans argent ont été signalés à leur propriétaire, contre 51 % de ceux qui en contenaient un peu. Les gens sont parfois plus honnêtes qu'on ne croit.",
"q": "Pourquoi Léa prête-t-elle d'abord un panier ?",
"r": "Pour tester la parole de Tom avec un petit risque avant d'en prendre un plus grand."
},
{
"t": "Se comparer et être jaloux",
"h": "Tom est content de sa récolte : 50 sacs. Puis il voit les 60 sacs du voisin. Il rentre fâché. Pourtant, ses 50 sacs n'ont pas bougé. Seule sa règle a changé : il ne mesure plus sa faim, il mesure le voisin. En plus, il ne voit que les sacs, pas les dettes ni les nuits blanches. L'envie est une alarme, comme les autres émotions. Elle peut dire : « Voilà quelque chose que je voudrais. » Tom a alors deux chemins. Il peut ruminer, ou demander : « Comment as-tu fait ? »",
"i": "La comparaison change ta joie sans changer ce que tu as : sers-t'en pour apprendre.",
"v": "Des études ont trouvé les médaillés de bronze souvent plus souriants que ceux d'argent. Le deuxième pense à l'or manqué, le troisième au podium gagné. Compare-toi surtout à toi, il y a six mois.",
"q": "Qu'est-ce qui a changé quand Tom voit les 60 sacs ?",
"r": "Sa façon de se mesurer, pas sa récolte."
}
]
},
{
"t": "La parole",
"d": "Écouter, convaincre, négocier, faire rire.",
"l": [
{
"t": "Écouter pour de vrai",
"h": "Léa dit à Tom : « Je suis épuisée, le four m'a encore lâchée. » Tom répond aussitôt : « Moi aussi, mon tracteur est en panne ! » Léa se tait. Tom attendait son tour, il n'écoutait pas. Nora passe ensuite. Elle dit : « Si je comprends bien, c'est surtout la fatigue qui pèse ? » Léa corrige : « Non, j'ai peur de perdre mes clients. » Voilà le vrai sujet. Écouter, c'est comme tenir un seau sous une fontaine. Si ton seau est déjà plein de ta réponse, rien n'y entre. Nora l'avait vidé.",
"i": "Écouter, c'est chercher à comprendre avant de préparer sa réponse.",
"v": "Aujourd'hui, dans une conversation, redis avec tes mots ce que tu as compris. Commence par « Si je comprends bien ». Puis laisse trois secondes de silence. L'autre va souvent corriger ou ajouter le plus important.",
"q": "Comment Nora découvre-t-elle le vrai souci de Léa ?",
"r": "Elle redit ce qu'elle a compris, et Léa peut la corriger."
},
{
"t": "Poser une bonne question",
"h": "Malik demande à un élève : « Tu as compris ? » L'élève répond oui, et ne dit rien de plus. Malik change de question : « Comment l'expliquerais-tu à ton petit frère ? » Là, l'élève parle, hésite, et montre où il bloque. Une question fermée est une porte étroite : seuls « oui » et « non » y passent. Une question ouverte est un grand portail. Elle commence souvent par comment, pourquoi ou qu'est-ce que. La meilleure vient ensuite, si tu as bien écouté. Elle s'accroche au dernier mot de l'autre : « Tu bloques où, exactement ? »",
"i": "Une bonne question ouvre la parole, et la suivante prouve que tu as écouté.",
"v": "Remplace « Ta journée s'est bien passée ? » par « Quel moment t'a marqué aujourd'hui ? ». Puis rebondis sur un détail de la réponse. Évite d'enchaîner dix questions : cela ressemble vite à un interrogatoire.",
"q": "Pourquoi la question « Tu as compris ? » n'aide-t-elle pas Malik ?",
"r": "Parce que l'élève peut répondre oui sans montrer où il bloque."
},
{
"t": "Un message, une idée",
"h": "Nora affiche une annonce sur la place. Elle parle du puits, de la fête, des impôts et du chien perdu. Le lendemain, chacun a retenu autre chose. Personne ne sait que le puits ferme samedi. Elle recommence : « Samedi, le puits sera fermé. Remplissez vos seaux vendredi. » Tout le monde comprend. Si tu lances cinq balles à quelqu'un, il n'en attrape aucune. Lance-en une seule. Nora avait aussi oublié une chose : elle savait déjà tout, ses lecteurs non. Ce qui te semble évident ne l'est pas toujours pour l'autre.",
"i": "Dis d'abord l'essentiel, avec une seule idée et ce que l'autre doit faire.",
"v": "En 1990, une chercheuse a fait taper des chansons connues avec les doigts. Ceux qui tapaient pensaient être compris une fois sur deux. En réalité, 3 chansons sur 120 furent reconnues. Avant d'envoyer un message, demande-toi : que sait déjà l'autre ?",
"q": "Pourquoi la première annonce de Nora échoue-t-elle ?",
"r": "Elle contient trop d'idées, et l'essentiel est noyé."
},
{
"t": "Raconter une histoire",
"h": "Tom dit : « Il faut réparer la barrière. » Personne ne bouge. Le lendemain, il raconte : « Hier soir, la petite chèvre de Léa a disparu. J'ai suivi ses traces jusqu'à la barrière cassée. Dix pas plus loin, il y avait le ravin. Je l'ai rattrapée au bord. » Cette fois, dix personnes prennent un marteau. Une histoire tient sur trois pieds, comme un tabouret. Quelqu'un veut quelque chose. Un obstacle bloque la route. À la fin, quelque chose a changé. Enlève l'obstacle, et tout s'écroule : une journée sans problème n'intéresse personne.",
"i": "Une histoire, c'est quelqu'un qui veut quelque chose, un obstacle, puis un changement.",
"v": "En entretien, ne dis pas seulement « Je suis sérieux ». Raconte une situation, le problème, ce que tu as fait et le résultat. Attention aussi : une histoire touchante n'est qu'un cas. Elle illustre une idée, elle ne la prouve pas.",
"q": "Quels sont les trois pieds d'une histoire ?",
"r": "Quelqu'un qui veut quelque chose, un obstacle et un changement."
},
{
"t": "Convaincre sans pousser",
"h": "Ada veut un moulin pour le village. Elle dit à Léa : « C'est une machine magnifique ! » Léa bâille. Ada se rappelle alors une chose : Léa se plaint souvent du prix de sa farine. Elle change de porte : « Ce moulin coûte 100 jetons et t'en fait économiser 10 par mois. » Léa se redresse. Puis Ada avoue : « En revanche, il ne tourne pas sans vent. » Léa lui fait encore plus confiance. Convaincre, c'est poser un pont. Il doit partir de la rive de l'autre, pas de la tienne.",
"i": "Pour convaincre, pars de ce qui compte pour l'autre et dis aussi les défauts.",
"v": "Avant de demander quelque chose, écris une phrase : « Pour lui, l'intérêt est que... ». Si tu ne peux pas la finir, retourne poser des questions. Donne ensuite une preuve vérifiable, et laisse à l'autre la liberté de refuser.",
"q": "Pourquoi Léa s'intéresse-t-elle enfin au moulin ?",
"r": "Parce qu'Ada parle de ce qui compte pour elle : les jetons économisés."
},
{
"t": "Dire non proprement",
"h": "On demande à Léa un gâteau pour ce soir. Elle est débordée. Elle répond : « Euh, peut-être, je vais voir. » Le client attend, Léa s'inquiète, et le gâteau n'arrive jamais. Son faux oui a fait plus de dégâts qu'un vrai non. La fois suivante, elle dit : « Non, pas ce soir. Je peux en faire un samedi. » C'est court, clair et poli. Ta journée est un panier de dix pommes. Chaque oui en prend une. Si tu dis oui à tout, il ne reste rien pour ce qui compte vraiment.",
"i": "Un non clair et poli respecte mieux l'autre qu'un oui que tu ne tiendras pas.",
"v": "Essaie cette formule : « Merci d'avoir pensé à moi. Non, je ne peux pas. » Une raison courte suffit, et tu n'es pas obligé d'en donner une. Si on insiste, répète la même phrase, calmement.",
"q": "Pourquoi le « peut-être » de Léa pose-t-il problème ?",
"r": "Le client attend pour rien, et la promesse n'est pas tenue."
},
{
"t": "Ne pas être d'accord",
"h": "Tom et Ada veulent améliorer le champ. Tom crie : « Ton idée de canal est idiote ! » Ada entend : « Tu es idiote. » Elle se défend, et le champ reste sec. Malik propose une règle du jeu. Avant de répondre, chacun doit redire l'idée de l'autre, jusqu'à ce que l'autre dise : « Oui, c'est ça. » Tom découvre alors que le canal est plus court qu'il ne croyait. Il garde un doute, mais sur le prix. La dispute était un ring. Elle devient une table : l'idée est posée au milieu, et on la regarde ensemble.",
"i": "Critique l'idée, jamais la personne, et seulement après l'avoir bien comprise.",
"v": "Au lieu de « Tu as tort », essaie : « Qu'est-ce qui te ferait changer d'avis ? » Pose-toi aussi la question. Si personne ne peut répondre, le débat tournera en rond. Vous pouvez alors rester en désaccord et bons amis.",
"q": "Quelle règle Malik impose-t-il avant de répondre ?",
"r": "Redire l'idée de l'autre jusqu'à ce qu'il confirme."
},
{
"t": "Négocier sans se battre",
"h": "Il reste une caisse de citrons au marché. Léa la veut, Ada aussi. Elles pourraient couper en deux, et chacune serait à moitié déçue. Nora demande simplement : « Pour quoi faire ? » Léa veut les zestes, la peau râpée, pour ses gâteaux. Ada veut le jus pour nettoyer ses machines. Chacune peut donc avoir tout ce qu'il lui faut. Ce que l'on réclame s'appelle une position : « Je veux la caisse. » La raison derrière s'appelle un intérêt. Les positions se cognent souvent. Les intérêts, eux, peuvent parfois s'emboîter comme deux pièces de puzzle.",
"i": "Avant de partager, demande pourquoi chacun veut ce qu'il veut.",
"v": "Un patron refuse une hausse de salaire ? Demande ce qui bloque. Il peut peut-être offrir une formation, un horaire souple ou un rendez-vous dans six mois. Prépare aussi ta solution de repli : ce que tu feras sans accord.",
"q": "Pourquoi Léa et Ada peuvent-elles gagner toutes les deux ?",
"r": "L'une veut la peau des citrons, l'autre veut le jus."
},
{
"t": "Pourquoi on rit",
"h": "À la boulangerie, Tom raconte : « Le docteur m'a dit : sans vin, la vie est plus longue. J'ai essayé hier. Il a raison, la journée n'en finissait pas. » Tout le monde rit. Pourquoi ? La première phrase ouvre un chemin : on pense à la santé. La fin tourne d'un coup vers l'ennui. L'esprit rate le virage, puis comprend, et cette petite surprise fait rire. Il faut aussi que personne ne se sente en danger. La même blague devant un malade tomberait à plat. Et le mot qui surprend va à la fin, jamais avant.",
"i": "Une blague prépare une attente, puis la casse d'un coup, sans blesser.",
"v": "Autre ressort, le double sens : « Que dit une imprimante dans l'eau ? J'ai papier ! » On entend « j'ai pas pied ». Pour t'entraîner, raccourcis et garde la surprise pour la fin. Moque-toi de toi plutôt que d'un plus faible.",
"q": "Où faut-il placer le mot qui surprend ?",
"r": "À la fin de la blague."
},
{
"t": "Repérer une manipulation",
"h": "Un inconnu frappe chez Tom. « Votre puits est empoisonné ! Donnez-moi 20 jetons dans l'heure. Et n'en parlez à personne. » Tom tremble et cherche sa bourse. Ada l'arrête et compte sur ses doigts. Un : une émotion très forte. Deux : l'urgence. Trois : le secret. C'est comme un pêcheur qui agite l'appât pour cacher l'hameçon. Convaincre, c'est t'aider à voir clair. Manipuler, c'est t'empêcher de voir. Ada propose d'aller demander à Nora. L'inconnu s'enfuit aussitôt. Une offre honnête supporte presque toujours une nuit de réflexion et l'avis d'un ami.",
"i": "Émotion forte, urgence et secret : si les trois sont là, arrête-toi et vérifie.",
"v": "Un « conseiller bancaire » t'appelle en panique ? Raccroche, puis compose toi-même le numéro de ta banque. Elle ne demande jamais ton mot de passe ni ton code. En France, un SMS suspect peut être transféré gratuitement au 33700.",
"q": "Quels sont les trois signes repérés par Ada ?",
"r": "Une émotion forte, l'urgence et le secret."
}
]
},
{
"t": "Penser autrement",
"d": "Des outils pour voir ce que tu ne voyais pas.",
"l": [
{
"t": "Le but n'est pas le plan",
"h": "Nora annonce : « Je veux que chacun mange du pain cet hiver. » Bravo, c'est un but. Mais comment faire ? Tom propose de planter plus, Ada de réparer le moulin, Sam de stocker. Mais Nora n'a que cinq personnes disponibles. Elle regarde ce qui bloque vraiment : le blé est là, mais le moulin est cassé. Elle met donc tout le monde sur le moulin et reporte le reste. Voilà une stratégie. Le but est le sommet de la montagne. La stratégie est le sentier choisi, avec les autres sentiers qu'on laisse de côté.",
"i": "Un but dit où tu vas, une stratégie dit par où passer et ce que tu laisses.",
"v": "« Apprendre l'anglais » est un but. « Je bloque à l'oral, donc je parle quinze minutes chaque soir et je laisse la grammaire ce mois-ci » est une stratégie. Cherche d'abord ce qui bloque.",
"q": "Pourquoi Nora choisit-elle le moulin ?",
"r": "Parce que c'est lui qui bloque : le blé est déjà là."
},
{
"t": "Le prix caché d'un choix",
"h": "Tom a une journée libre. Il peut réparer son toit ou vendre ses pommes au marché, pour 8 jetons. Il répare le toit lui-même et se vante : « Ça ne m'a rien coûté ! » Léa sourit : « Si, 8 jetons. » Ce sont ceux qu'il n'a pas gagnés au marché. Un choix est un carrefour : prendre une route, c'est renoncer à l'autre. La meilleure route abandonnée est le prix caché. On l'appelle le coût d'opportunité. Tom a peut-être bien fait, car son toit fuyait. Mais maintenant, il choisit en voyant tout le prix.",
"i": "Le vrai prix d'un choix comprend la meilleure chose à laquelle tu renonces.",
"v": "Des études montrent qu'on oublie souvent ce prix, même si l'effet est plus petit qu'annoncé au départ. Avant d'acheter un objet à 60 euros, finis cette phrase : « Avec ces 60 euros, je pourrais aussi... ».",
"q": "Pourquoi le toit de Tom n'est-il pas gratuit ?",
"r": "Parce que Tom renonce aux 8 jetons qu'il aurait gagnés au marché."
},
{
"t": "Et ensuite ?",
"h": "Des rats envahissent le village. Nora promet un jeton par queue de rat. Super idée ! Au bout d'une semaine, les queues s'empilent. Mais les rats sont toujours là. Malik enquête et découvre des rats sans queue qui courent partout. Certains voisins les relâchent pour qu'ils fassent des petits. D'autres en élèvent ! Nora avait pensé au premier domino : payer donne envie de chasser. Elle avait oublié le deuxième : payer donne envie d'avoir des rats. Avant de pousser un domino, regarde donc toute la file. Une petite question suffit souvent : « Et ensuite ? »",
"i": "Après chaque idée, demande au moins deux fois « Et ensuite ? »",
"v": "C'est une histoire vraie : à Hanoï, en 1902, l'administration coloniale française payait les queues de rat, et cela s'est retourné contre elle. Teste chez toi : « Je me couche tard. Et ensuite ? Je suis fatigué. Et ensuite ? »",
"q": "Quel effet Nora avait-elle oublié ?",
"r": "Payer les queues donne aussi envie de garder et d'élever des rats."
},
{
"t": "Raisonner à l'envers",
"h": "Le village prépare sa grande fête. Tout le monde cherche comment la réussir, et personne n'a d'idée. Ada retourne la question : « Comment la rater à coup sûr ? » Les réponses fusent. Pas d'eau. Pas d'abri s'il pleut. Deux musiques en même temps. Une date que personne ne connaît. Nora note tout, puis fait l'inverse, point par point. La fête est presque prête. Pour traverser une rivière, repérer les trous est souvent plus facile que trouver le chemin parfait. Éviter les grosses bêtises mène déjà très loin.",
"i": "Demande-toi comment échouer à coup sûr, puis évite chaque point de la liste.",
"v": "Avant un projet, imagine que tu es dans six mois et que tout a raté. Écris cinq raisons. Le psychologue Gary Klein appelle cela un « pré-mortem » : on examine l'échec avant qu'il arrive.",
"q": "Quelle question Ada pose-t-elle ?",
"r": "Comment rater la fête à coup sûr ?"
},
{
"t": "Chercher à avoir tort",
"h": "Malik écrit 2, 4, 6 au tableau. « J'ai une règle secrète. Proposez d'autres suites, je dirai si elles marchent. » Tom essaie 8, 10, 12. Ça marche. Puis 20, 22, 24. Ça marche aussi. Il est sûr de lui : « On ajoute deux ! » Perdu. Ada, elle, tente de casser son idée : 1, 5, 9. Ça marche ! Puis 9, 5, 1. Raté. La règle était simplement : des nombres de plus en plus grands. Tom frappait aux portes déjà ouvertes. Ada a testé celle qui pouvait lui dire non, et elle a appris davantage.",
"i": "Pour savoir si une idée est solide, cherche ce qui pourrait la casser.",
"v": "C'est un vrai test, inventé par Peter Wason en 1960. Environ une personne sur cinq trouvait la règle dès sa première réponse. Prends une de tes certitudes et cherche aujourd'hui le meilleur argument contre elle.",
"q": "Pourquoi Ada apprend-elle plus que Tom ?",
"r": "Elle teste des suites qui pourraient prouver que son idée est fausse."
},
{
"t": "Compter les chances",
"h": "Ada annonce : « 30 % de risque de pluie demain. » Il pleut, et Tom râle : « Tu t'es trompée ! » Pas forcément. Pour comprendre, imagine un sac avec 10 billes : 3 bleues pour la pluie, 7 jaunes pour le soleil. Ada pioche une bille. Tomber sur une bleue n'a rien de bizarre. Pour juger Ada, il faut regarder beaucoup de jours. Sur 100 jours annoncés à 30 %, il devrait pleuvoir environ 30 fois. S'il pleut 80 fois, elle s'est vraiment trompée de sac. Un seul jour ne prouve presque rien.",
"i": "Une probabilité dit combien de fois sur 100, pas ce qui arrivera demain.",
"v": "Un titre dit : « Le risque double ! » Demande toujours : « De combien à combien ? » Passer de 1 à 2 personnes sur 10 000, c'est doubler. Pourtant, 9 998 personnes sur 10 000 ne sont pas touchées.",
"q": "S'il pleut un jour annoncé à 30 %, Ada s'est-elle forcément trompée ?",
"r": "Non, avec 30 %, la pluie arrive environ 3 fois sur 10."
},
{
"t": "Cause ou coïncidence ?",
"h": "Malik remarque une chose étrange. Les jours où Léa vend beaucoup de glaces, il y a plus de baignades dangereuses à la rivière. Tom s'écrie : « Interdisons les glaces ! » Mais Malik cherche un troisième personnage caché. C'est la chaleur. Quand il fait chaud, on mange des glaces. Quand il fait chaud, on se baigne aussi. Les deux montent ensemble, comme deux bateaux sur la même marée. Aucun des deux ne soulève l'autre. Avant de dire « à cause de », vérifie trois pistes : le hasard, l'ordre inversé et la cause cachée.",
"i": "Deux choses qui bougent ensemble ne sont pas forcément cause l'une de l'autre.",
"v": "En 2000, un article a montré que les pays d'Europe avec plus de cigognes avaient aussi plus de naissances. La taille du pays peut l'expliquer : un grand pays a plus de tout. Devant un titre choc, cherche la marée cachée.",
"q": "Quelle est la cause cachée derrière les glaces et les baignades ?",
"r": "La chaleur, qui fait monter les deux."
},
{
"t": "Repartir de la base",
"h": "Au village, on porte l'eau dans des seaux depuis toujours. Tom demande à Ada un seau plus léger. Ada pose le seau par terre et demande : « De quoi a-t-on vraiment besoin ? » Pas d'un seau. On a besoin d'eau dans la maison. Que sait-elle de sûr ? L'eau descend toute seule, et la source est plus haute que les maisons. Elle creuse donc une rigole. Plus personne ne porte rien. C'est comme démonter une maison de briques. On garde les briques solides, on jette les habitudes, puis on rebâtit. Ces briques s'appellent des premiers principes.",
"i": "Sépare ce qui est vraiment sûr de ce qu'on fait par habitude, puis reconstruis.",
"v": "Longtemps, on a surtout amélioré la poignée des valises. En 1970, Bernard Sadow a repensé le besoin : déplacer, pas porter. Il a fait breveter une valise à roulettes en 1972, même s'il en existait déjà quelques essais. Demande souvent : « À quoi ça sert, au fond ? »",
"q": "De quoi le village avait-il vraiment besoin ?",
"r": "D'eau dans les maisons, pas de meilleurs seaux."
},
{
"t": "Changer de place pour mieux voir",
"h": "Une grosse pierre bloque la place. Du côté de Tom, elle est lisse. Du côté de Léa, elle a un trou. Ils se disputent une heure : « Elle est lisse ! » « Elle est percée ! » Malik leur propose d'échanger leurs places. Silence. Ils avaient chacun un morceau de la vérité. Un problème est souvent comme cette pierre : on ne voit jamais tous les côtés sans bouger. Alors Malik fait le tour. Que voit un enfant ? Un vieux voisin ? Quelqu'un qui arrive demain ? Bouger ne veut pas dire que tout se vaut : si l'on dit que la pierre est en bois, on se trompe.",
"i": "Avant de conclure, fais le tour du problème avec les yeux d'au moins une autre personne.",
"v": "Sur la célèbre photo de la Terre prise par Apollo 17 en 1972, le sud était en haut. On l'a souvent retournée, par habitude. Face à un souci, demande-toi : « Que conseillerais-je à un ami dans ma situation ? »",
"q": "Pourquoi Tom et Léa se disputent-ils ?",
"r": "Chacun ne voit qu'un côté de la pierre."
},
{
"t": "Décider sans tout savoir",
"h": "Léa hésite : faut-il vendre du pain aux noix ? Elle questionne, compte, hésite encore. Trois mois passent. Nora lui demande : « Si ça rate, peux-tu revenir en arrière ? » Oui, bien sûr. Il suffit d'arrêter. Alors Léa en fait dix, un samedi, et regarde. C'est une porte qui s'ouvre dans les deux sens. Vendre la boulangerie serait autre chose. Cette porte-là se referme derrière toi. Là, on prend son temps, on imagine l'échec, on demande des avis. Attendre d'être sûr à 100 % est aussi un choix, avec son prix caché.",
"i": "Si tu peux revenir en arrière, essaie vite et petit ; sinon, prends ton temps.",
"v": "Jeff Bezos, fondateur d'Amazon, a popularisé cette image des deux portes. Pour une décision, note ce que tu crois, tes chances sur 100 et une date pour vérifier. Tu apprendras même en te trompant.",
"q": "Pourquoi Léa peut-elle essayer vite le pain aux noix ?",
"r": "Parce qu'elle peut arrêter facilement si cela ne marche pas."
}
]
},
{
"t": "Les sciences",
"d": "La matière, le vivant, le cerveau.",
"l": [
{
"t": "Tester une idée sans tricher",
"h": "Tom affirme que la musique fait pousser ses tomates. Ada ne se moque pas. Elle prend vingt jeunes plants semblables, avec la même terre, la même eau et le même soleil. Dix plants écoutent de la musique, dix restent au calme. Avant de commencer, elle écrit quel résultat donnerait tort à Tom. Un mois plus tard, elle mesure tout. Les deux groupes ont presque la même taille. Tom est déçu, mais il a appris quelque chose. Ada demande ensuite à Malik de refaire l'essai chez lui. Un résultat devient solide quand d'autres le retrouvent.",
"i": "Une idée scientifique doit pouvoir être testée, et donc risquer de perdre.",
"v": "Tu crois que le café du soir gêne ton sommeil ? Note tes nuits une semaine avec, puis une semaine sans. Garde la même heure de coucher. Tu auras un indice, pas une preuve définitive.",
"q": "Pourquoi Ada garde-t-elle la même terre et la même eau pour tous les plants ?",
"r": "Pour que la musique soit la seule différence entre les deux groupes."
},
{
"t": "La plus petite miette d'or",
"h": "Sam possède un lingot d'or pur. Il le coupe en deux, puis encore en deux, et recommence en pensée. Un jour, il arrive au plus petit morceau qui soit encore de l'or. C'est un atome. Au centre se trouve le noyau, fait de protons et de neutrons. Autour, il y a des électrons, bien plus légers. Si l'atome était large comme le village, son noyau tiendrait dans la main de Sam. Pourtant, il porte presque toute la masse. Attention, les électrons ne tournent pas comme de petites planètes. On les décrit plutôt comme un nuage.",
"i": "Toute la matière qui t'entoure est faite d'atomes, chacun avec un noyau minuscule et des électrons autour.",
"v": "L'eau que tu bois est faite de groupes d'atomes appelés molécules. Chaque molécule d'eau réunit deux atomes d'hydrogène et un atome d'oxygène. C'est ce que veut dire la formule H2O.",
"q": "Que trouve-t-on au centre d'un atome ?",
"r": "Un noyau minuscule, fait de protons et de neutrons."
},
{
"t": "La corde qui fait le tour du village",
"h": "Tu connais les électrons. Dans un métal, certains peuvent se déplacer. Imagine une longue corde qui fait le tour du village et revient à son départ. Des habitants la laissent glisser entre leurs mains. Ada tire dessus : c'est la pile. Toute la corde bouge presque aussitôt, même à l'autre bout. Tom serre plus fort, et ses mains chauffent : c'est la lampe. Si quelqu'un coupe la corde, tout s'arrête. Dans un fil, les électrons avancent lentement, mais le mouvement démarre partout presque en même temps. Voilà pourquoi la lampe s'allume tout de suite.",
"i": "Un courant électrique est un déplacement de charges, comme les électrons, dans un circuit fermé.",
"v": "Un interrupteur ouvre ou ferme le circuit, comme si on coupait puis renouait la corde. Ne touche jamais un fil abîmé ni une prise cassée. Coupe le courant au tableau et appelle un électricien.",
"q": "Pourquoi tout s'arrête-t-il quand on coupe la corde ?",
"r": "Le circuit n'est plus fermé, donc le courant ne circule plus."
},
{
"t": "L'énergie change de costume",
"h": "Tom mange le pain de Léa. Grâce à cette énergie, il monte un sac de blé en haut du moulin. Le sac peut maintenant tomber : l'énergie est stockée dans sa hauteur. Il le lâche au bout d'une corde. En descendant, le sac fait tourner une roue. La roue frotte et chauffe un peu l'air. À chaque étape, l'énergie change de costume. Si Ada compte tout, chaleur comprise, le total reste le même. Mais la chaleur dispersée dans l'air est difficile à récupérer. C'est pourquoi la roue finit par s'arrêter.",
"i": "L'énergie ne disparaît pas : elle change de forme, souvent en chaleur difficile à réutiliser.",
"v": "Sur ta facture, un kilowattheure est une quantité d'énergie. Un radiateur de 1 000 watts la consomme en une heure. Une ampoule de 10 watts met cent heures. Regarde donc d'abord ce qui chauffe.",
"q": "Où part l'énergie quand la roue ralentit ?",
"r": "Surtout en chaleur, à cause des frottements."
},
{
"t": "La Lune tombe sans nous toucher",
"h": "Ada lance une balle du haut du clocher. La balle tombe près de la mairie. Elle lance plus fort, et la balle tombe après le champ de Tom. Imagine maintenant un lancer gigantesque, sans air pour freiner. La balle tombe toujours, mais la Terre est ronde. Le sol se dérobe sous elle à mesure qu'elle descend. Elle tourne alors autour de la Terre sans jamais la toucher. C'est ce que fait la Lune. La Terre l'attire, car toutes les masses s'attirent. Cette attraction s'appelle la gravité. Elle faiblit avec la distance.",
"i": "Être en orbite, c'est tomber en continu, mais assez vite de côté pour toujours manquer le sol.",
"v": "Les astronautes de la Station spatiale flottent, et pourtant la gravité y vaut encore près de 90 % de celle du sol. Ils flottent parce que la station et eux tombent ensemble.",
"q": "Pourquoi la balle lancée très fort ne touche-t-elle jamais le sol ?",
"r": "Elle tombe, mais le sol courbe de la Terre se dérobe sous elle."
},
{
"t": "Voir, c'est recevoir",
"h": "La nuit, Nora cherche une pomme dans la réserve. Elle ne voit rien. Elle allume une lampe. La lumière part de la lampe, touche la pomme, rebondit et entre dans son œil. L'œil n'envoie rien : il reçoit, comme une boîte aux lettres. Ce courrier va très vite, environ 300 000 kilomètres par seconde. Dans la réserve, le trajet semble immédiat. Depuis le Soleil, il dure un peu plus de huit minutes. Tu ne vois donc jamais une chose exactement comme elle est maintenant. Tu la vois comme elle était quand la lumière est partie.",
"i": "Tu vois un objet quand sa lumière arrive dans ton œil, après un voyage très rapide mais pas immédiat.",
"v": "Ce soir, regarde une étoile. Sa lumière a voyagé des années, parfois des siècles, avant de t'atteindre. Regarder loin, c'est regarder le passé. Ne regarde jamais le Soleil directement : il peut abîmer tes yeux.",
"q": "Que fait la lumière de la lampe avant d'arriver dans l'œil de Nora ?",
"r": "Elle touche la pomme et rebondit vers son œil."
},
{
"t": "Ton corps est un immense village",
"h": "Au village, Léa fait le pain, Tom cultive et Sam garde la caisse. Personne ne fait tout. Ton corps fonctionne un peu ainsi. Ses habitants sont des cellules, de minuscules sacs vivants, eux-mêmes faits d'atomes. Certaines transportent l'oxygène. D'autres tirent sur les muscles ou digèrent le repas. Au départ, tu étais une seule cellule. Elle s'est divisée, encore et encore. Chaque nouvelle cellule a hérité du même livre de recettes, l'ADN. Mais chacune n'ouvre que certaines pages. C'est ainsi que naissent des métiers différents.",
"i": "Ton corps est une équipe de cellules spécialisées, toutes issues d'une seule cellule de départ.",
"v": "Selon une estimation publiée en 2016, un adulte compte environ 30 000 milliards de cellules humaines. Quand une petite coupure se referme, des cellules de peau se divisent pour combler le trou.",
"q": "Pourquoi tes cellules ont-elles des métiers différents avec le même ADN ?",
"r": "Chacune n'utilise que certaines pages du livre de recettes."
},
{
"t": "Les lapins du champ blanc",
"h": "Près du champ de Tom, la neige tient presque toute l'année. Des lapins y vivent, bruns ou blancs. La couleur vient de l'ADN, le livre de recettes reçu des parents. En le recopiant, la nature fait parfois de petites erreurs, au hasard. Le renard repère mieux les bruns sur la neige. Les blancs survivent plus souvent et font plus de petits. Après de nombreuses générations, presque tous les lapins sont blancs. Aucun lapin n'a changé de couleur par effort. C'est le groupe qui a changé. Si la neige disparaissait, les bruns auraient l'avantage.",
"i": "L'évolution, c'est un groupe qui change peu à peu, car certains traits aident à avoir plus de descendants.",
"v": "Les bactéries, des êtres vivants d'une seule cellule, évoluent vite. Un antibiotique tue les plus fragiles, et les résistantes peuvent se multiplier. Prends donc un antibiotique seulement sur ordonnance, en suivant la dose et la durée prescrites.",
"q": "Qu'est-ce qui a changé : chaque lapin ou le groupe ?",
"r": "Le groupe, au fil des générations."
},
{
"t": "Le portrait du voleur",
"h": "Un voleur inconnu entre au village. Les gardiens mettent des jours à le reconnaître, et il fait des dégâts. Une fois battu, son portrait reste au poste. S'il revient, il est arrêté plus vite. Ton corps a aussi ses gardiens : c'est le système immunitaire. Les voleurs sont certains microbes, comme des bactéries ou des virus. Beaucoup d'autres microbes sont inoffensifs ou utiles. Un vaccin montre le portrait aux gardiens sans envoyer le vrai voleur en pleine forme. Le corps s'entraîne avant l'attaque. Parfois, le portrait s'efface ou le voleur se déguise. Il faut alors un rappel.",
"i": "Un vaccin entraîne tes défenses à reconnaître un microbe avant de le rencontrer pour de vrai.",
"v": "La variole, une maladie souvent mortelle, a été déclarée éradiquée en 1980 grâce à la vaccination. Aucun vaccin ne protège à 100 %. Pour savoir si tes rappels sont à jour, demande à un médecin ou à un pharmacien.",
"q": "À quoi sert le portrait du voleur ?",
"r": "À permettre aux gardiens de reconnaître le microbe plus vite."
},
{
"t": "Le sentier dans les blés",
"h": "Malik traverse un champ de blé pour la première fois. Il avance lentement et ne laisse qu'une trace légère. S'il repasse souvent, un sentier apparaît, et la marche devient facile. S'il ne revient jamais, le blé cache le passage. Dans ton cerveau, des cellules appelées neurones échangent des signaux électriques et chimiques. Quand tu apprends, certaines liaisons entre elles se renforcent. Chercher un souvenir revient à reprendre le sentier. L'image a une limite : un souvenir n'est pas rangé sur un seul chemin. Il s'appuie sur tout un réseau. Le cerveau le reconstruit, parfois avec des erreurs.",
"i": "On retient mieux en allant rechercher un souvenir qu'en relisant simplement la page.",
"v": "Ferme cette leçon et raconte-la à voix haute. Vérifie ensuite ce que tu as oublié. Recommence demain, puis dans une semaine. L'effort pour retrouver l'idée aide la mémoire, même s'il semble pénible.",
"q": "Que faut-il faire pour garder le sentier visible ?",
"r": "Y repasser, c'est-à-dire aller rechercher le souvenir plusieurs fois."
}
]
},
{
"t": "Les mystères",
"d": "Neutrons, temps, trous noirs, univers.",
"l": [
{
"t": "Le neutron, voisin sans dispute",
"h": "Au centre de l'atome, imagine une toute petite maison. Des protons y vivent serrés. Ils portent la même charge électrique, donc ils se repoussent, comme des voisins fâchés. Arrive le neutron, qui n'a pas de charge. Il ne rajoute aucune dispute. En plus, il tient fermement la main de tous ses proches. Cette poignée de main s'appelle l'interaction forte. Elle lie protons et neutrons, mais seulement de très près. Ici, l'image du village s'arrête : ces particules n'ont ni mains ni humeur. Et les protons se tiennent aussi entre eux par cette force. Elle ne suffit simplement pas toujours.",
"i": "Le neutron n'a pas de charge électrique et aide le noyau à tenir ensemble.",
"v": "Le carbone ordinaire a souvent six neutrons. Le carbone 14 en a huit, et son noyau se transforme lentement. Les archéologues mesurent ce qu'il en reste pour dater du bois ou des os anciens, jusqu'à 50 000 ans environ.",
"q": "Pourquoi le neutron n'ajoute-t-il pas de répulsion électrique ?",
"r": "Parce qu'il n'a pas de charge électrique."
},
{
"t": "Le courant qui fait la navette",
"h": "Tu te souviens de la corde qui fait le tour du village. Avec une pile, Ada la tire toujours dans le même sens. C'est le courant continu. Avec la prise, elle tire, pousse, tire, pousse. La corde avance et recule sur place. Les mains de Tom chauffent quand même, comme une scie coupe dans les deux sens. C'est le courant alternatif. En France, il fait cinquante allers-retours par seconde. L'image a une limite : l'énergie n'est pas portée par des électrons qui feraient tout le voyage. Elle passe par des champs électriques et magnétiques, invisibles, autour des fils.",
"i": "Le courant alternatif change sans cesse de sens et transporte pourtant de l'énergie.",
"v": "Un appareil appelé transformateur modifie facilement la tension, c'est-à-dire la poussée électrique, du courant alternatif. Une tension très haute limite les pertes sur les longues lignes. Ton chargeur de téléphone le transforme ensuite en courant continu. N'ouvre jamais un chargeur.",
"q": "Quelle est la différence entre le courant d'une pile et celui d'une prise ?",
"r": "Celui de la pile garde le même sens, celui de la prise fait des allers-retours."
},
{
"t": "Deux horloges, deux durées",
"h": "Ada invente une horloge. Un éclair de lumière rebondit entre deux miroirs, en bas puis en haut. Chaque rebond fait un tic. Elle l'installe dans un train très rapide. Dans le wagon, l'éclair monte tout droit. Depuis la place, Nora le voit avancer aussi, donc suivre un chemin plus long, en biais. Or la lumière a la même vitesse pour les deux. Pour Nora, chaque tic du train dure donc plus longtemps. Avec une vraie balle, l'image serait fausse, car le train lui donnerait de la vitesse. La lumière, elle, ne gagne rien. À la vitesse d'un train réel, l'écart est minuscule.",
"i": "Le temps ne s'écoule pas au même rythme pour tous : cela dépend du mouvement, et aussi de la gravité.",
"v": "Les horloges des satellites GPS se décalent d'environ 38 millionièmes de seconde par jour. Leur vitesse les ralentit, mais la gravité plus faible en altitude les accélère davantage. Sans correction, l'erreur de position grandirait de plusieurs kilomètres par jour.",
"q": "Pourquoi chaque tic dure-t-il plus longtemps vu par Nora ?",
"r": "La lumière suit un chemin plus long, mais garde la même vitesse."
},
{
"t": "Partir un an, revenir dix ans plus tard",
"h": "Ada monte dans un vaisseau imaginaire. Il file à 99,5 % de la vitesse de la lumière, puis revient. Pour elle, le voyage dure un an. Elle a mangé, dormi et vieilli d'un an. Au village, dix ans ont passé. Léa a des cheveux gris et les enfants sont grands. Ada est donc arrivée dans le futur du village. L'image a une limite : elle n'a pas sauté par-dessus dix ans. Son temps s'est simplement écoulé autrement, sans qu'elle sente rien. Elle ne peut pas revenir en arrière pour autant. Et aucun vaisseau connu n'approche une telle vitesse.",
"i": "Voyager vers le futur est réel et mesuré, mais avec nos moyens l'écart reste minuscule.",
"v": "L'astronaute Scott Kelly a passé près d'un an dans la Station spatiale. Le calcul donne environ neuf millièmes de seconde de vieillissement en moins que sur Terre. C'est minuscule, mais des horloges très précises ont confirmé ce genre d'effet.",
"q": "Combien d'années passent au village pendant l'année d'Ada ?",
"r": "Dix ans."
},
{
"t": "Revenir hier : personne ne sait faire",
"h": "Sam a perdu cent jetons hier. Il voudrait revenir la veille pour s'avertir. Mais s'il s'avertit, il ne perd rien. Alors pourquoi serait-il revenu ? L'histoire se mord la queue : c'est un paradoxe. Certaines solutions des équations d'Einstein contiennent des boucles dans le temps. Elles demandent des conditions que personne n'a observées ou su créer. En 1992, Stephen Hawking a proposé que la nature les empêche. C'est une conjecture, donc une idée sérieuse mais non prouvée. L'image a une limite : elle fait du passé un lieu où l'on retourne. Rien ne prouve qu'on puisse y aller.",
"i": "Aucun voyage vers le passé n'a jamais été observé, et la question théorique n'est pas entièrement réglée.",
"v": "Voir le passé est possible, y aller est autre chose. La lumière de la galaxie d'Andromède est partie il y a environ 2,5 millions d'années. Si une vidéo promet une machine à remonter le temps, demande les preuves.",
"q": "A-t-on déjà observé un voyage vers le passé ?",
"r": "Non, jamais. En théorie, la question reste discutée."
},
{
"t": "E=mc², le taux de change géant",
"h": "Chez Sam, un jeton s'échange contre quelques pièces. Imagine un guichet où un seul jeton vaut une montagne de pièces. Le jeton, c'est la masse, notée m. Les pièces, c'est l'énergie, notée E. Le taux de change est c², la vitesse de la lumière multipliée par elle-même. Ce nombre est gigantesque. Une masse minuscule correspond donc à une énergie énorme. L'image a deux limites. Aucun guichet ne transforme un pain entier en énergie. Et la masse n'est pas vraiment une autre monnaie : elle mesure l'énergie contenue dans un objet au repos. Un pain chaud pèse même infiniment peu plus que le même pain froid.",
"i": "La masse d'un objet au repos mesure l'énergie qu'il contient, et un peu de masse correspond à énormément d'énergie.",
"v": "Le Soleil brille en perdant de la masse. Il perd environ quatre millions de tonnes par seconde sous forme de lumière. C'est énorme pour nous, mais presque rien pour lui : il brille depuis plus de quatre milliards d'années.",
"q": "Dans E=mc², que veulent dire E, m et c ?",
"r": "L'énergie, la masse et la vitesse de la lumière."
},
{
"t": "La rumeur dans le noyau",
"h": "Nora confie une rumeur à une personne. Celle-ci la répète à deux autres, qui font pareil. Bientôt, tout le village est au courant. Dans l'uranium, un neutron peut casser un gros noyau en deux. C'est la fission. Le noyau cassé libère de l'énergie et deux ou trois neutrons. Ceux-ci peuvent casser d'autres noyaux. C'est une réaction en chaîne. Dans une centrale, on absorbe une partie des neutrons pour que la rumeur ne s'emballe pas. L'image s'arrête là : les habitants restent entiers, pas les noyaux. Les morceaux pèsent un peu moins au total. Cette différence, c'est l'énergie de E=mc².",
"i": "La fission casse de gros noyaux et libère de l'énergie, en chaîne si des neutrons en cassent d'autres.",
"v": "Dans une centrale, cette chaleur produit de la vapeur, qui fait tourner une machine fabriquant du courant alternatif. La production émet peu de CO2. Elle laisse aussi des déchets radioactifs, dont certains doivent être isolés très longtemps.",
"q": "Pourquoi absorbe-t-on des neutrons dans une centrale ?",
"r": "Pour garder la réaction en chaîne sous contrôle."
},
{
"t": "La rivière qui va trop vite",
"h": "Tom rame sur la rivière du village. Au loin, il y a une chute. Plus il s'approche, plus le courant accélère. À partir d'une certaine ligne, l'eau va plus vite que lui. Même en ramant de toutes ses forces, il ne peut plus revenir. Près d'un trou noir, cette ligne s'appelle l'horizon. Au-delà, même la lumière ne ressort pas, et rien ne va plus vite qu'elle. L'image a ses limites. L'espace n'est pas de l'eau et l'horizon n'est pas une paroi. Un trou noir n'est pas non plus un aspirateur. De loin, il attire comme une étoile de même masse.",
"i": "Un trou noir est une région où la gravité est si forte que même la lumière ne peut pas en sortir.",
"v": "Si un trou noir de même masse remplaçait le Soleil, la Terre garderait la même orbite, mais dans le froid et la nuit. En 2019, des astronomes ont publié la première image de l'ombre d'un trou noir, dans la galaxie M87.",
"q": "Que se passe-t-il au-delà de l'horizon ?",
"r": "Plus rien ne peut ressortir, même la lumière."
},
{
"t": "Les grains qui font des vagues",
"h": "Léa lance des grains de blé vers un mur percé de deux fentes. Derrière, ils forment deux tas. C'est normal. Avec des vagues, on obtient plutôt des bandes, là où elles s'ajoutent. Ada envoie maintenant des électrons, un par un. Chacun laisse un seul point, comme un grain. Mais après des milliers de points, des bandes apparaissent, comme avec des vagues. L'image du grain cesse alors d'être juste. Un grain passe par une fente précise. Pour l'électron, on ne peut pas le dire. Si on mesure son passage, les bandes disparaissent. Les calculs marchent très bien. Leur sens profond est encore débattu.",
"i": "À très petite échelle, on calcule des probabilités, et les objets ne sont ni de simples grains ni de simples vagues.",
"v": "Les puces de ton téléphone, les lasers et les ampoules LED reposent sur la physique quantique. En revanche, le mot « quantique » sur un bracelet ou un soin ne prouve rien. Demande des essais sérieux.",
"q": "Que voit-on après des milliers d'électrons envoyés un par un ?",
"r": "Des bandes, comme avec des vagues."
},
{
"t": "Le pain aux raisins du cosmos",
"h": "Léa prépare une pâte pleine de raisins. En levant, la pâte éloigne chaque raisin de tous les autres. Aucun raisin n'est spécial. Remplace les raisins par des groupes de galaxies et la pâte par l'espace. Voilà l'expansion de l'Univers. Remontons le film : il y a environ 13,8 milliards d'années, tout était extrêmement dense et chaud. On appelle Big Bang cette phase et l'expansion qui suit. L'image a une limite : le pain a un bord, un centre et un four autour. On ne connaît rien de tel pour l'Univers. Et personne ne sait s'il y avait un « avant ».",
"i": "L'Univers était très dense et très chaud, puis il s'est étendu et refroidi, mais son tout début reste inconnu.",
"v": "On capte encore une lumière très ancienne, partie environ 380 000 ans après cette phase chaude. Elle a été repérée dans les années 1960. Aujourd'hui, plusieurs mesures de la vitesse d'expansion ne s'accordent pas. Les chercheurs cherchent pourquoi.",
"q": "Pourquoi l'image du pain n'est-elle pas parfaite ?",
"r": "Le pain a un bord et un centre, et on n'en connaît pas à l'Univers."
}
]
},
{
"t": "Les génies",
"d": "Leur façon de travailler, sans la légende.",
"l": [
{
"t": "Léonard : noter les questions simples",
"h": "Au village, tout le monde demande à Léa le prix du pain. Imagine Léonard de Vinci dans la file. Lui demanderait pourquoi la croûte craque. Ses vrais carnets sont pleins de questions de ce genre. Qu'est-ce qu'éternuer ? Qu'est-ce que bâiller ? Il se donne aussi des tâches : décrire la langue du pic et la mâchoire du crocodile. Puis il regarde longtemps et il dessine. Dessiner oblige à voir ce qu'on croyait connaître. Il avait aussi un défaut : beaucoup de projets sont restés inachevés. Copie donc sa curiosité, puis choisis une question à mener au bout.",
"i": "Une question notée puis observée de près vaut mieux qu'une réponse toute faite.",
"v": "Dessine un robinet ou une chaussure, puis note trois questions. Mythe corrigé : Léonard n'a pas fait voler d'hélicoptère. Sa « vis aérienne » est restée un dessin, et la force humaine n'aurait pas suffi à la soulever.",
"q": "À quoi sert le dessin dans la méthode de Léonard ?",
"r": "À voir vraiment ce qu'on croyait déjà connaître."
},
{
"t": "Ibn al-Haytham : douter, puis tester",
"h": "Tu sais noter des questions. Il faut maintenant se méfier des réponses. Quand Sam propose un contrat, Nora ne le croit pas sur parole. Elle cherche la faille. Ibn al-Haytham, savant né vers 965 à Bassora, lisait ainsi. Il conseillait de se faire l'ennemi de tout ce qu'on lit. Il ajoutait qu'il faut aussi se méfier de soi-même. Pour étudier la lumière, il place plusieurs lampes devant l'ouverture d'une pièce sombre. Chaque lampe crée sa tache sur le mur. Il en cache une : seule sa tache disparaît. Les lumières se croisent donc sans se mélanger.",
"i": "Attaque les idées des autres, puis les tiennes, et change une seule chose à la fois pour vérifier.",
"v": "Prends une phrase que tu crois vraie et cherche ce qui la contredirait. Mythe corrigé : il n'a inventé ni la chambre noire ni, à lui seul, la méthode scientifique. Des descriptions plus anciennes existaient. Il en a fait un usage remarquable.",
"q": "Que se passe-t-il quand il cache une seule lampe ?",
"r": "Seule la tache de cette lampe disparaît."
},
{
"t": "Newton : refaire jusqu'à ce que ce soit solide",
"h": "Léa a perdu une recette. Elle la refait de mémoire, trouve des trous et finit par écrire tout un livre. Il est arrivé quelque chose de proche à Isaac Newton. En 1684, l'astronome Edmond Halley lui demande quelle forme a la trajectoire d'une planète. Newton répond : une ellipse, un cercle aplati. Il dit l'avoir calculé, mais ne retrouve pas la feuille. C'est ce que rapporte un récit plus tardif. Il reprend alors le travail. Son court texte grandit et devient un grand livre, les Principia, publié en 1687. La question d'un ami avait relancé une vieille idée.",
"i": "Refaire un raisonnement depuis le début montre ce qu'on sait vraiment et ce qui manque.",
"v": "Refais sans notes un calcul ou une explication que tu crois maîtriser. Mythe corrigé : la pomme n'a pas frappé sa tête. Un ami rapporte que Newton a parlé d'une pomme qui tombe. La théorie complète a demandé environ vingt ans.",
"q": "Que fait Newton quand il ne retrouve pas sa feuille ?",
"r": "Il refait le travail, et cela devient un grand livre."
},
{
"t": "Franklin : copier, cacher, comparer",
"h": "Malik apprend à écrire à ses élèves. Il pourrait dire : « Lisez de beaux textes. » Benjamin Franklin, jeune apprenti imprimeur, a trouvé plus efficace. Il prend un article qu'il admire. Il note un petit indice pour chaque phrase. Il range le tout quelques jours. Puis il réécrit l'article avec ses indices seulement. Enfin, il compare avec l'original et corrige ses fautes. Parfois, il mélange même les indices pour apprendre à ordonner ses idées. C'est la méthode de Newton rendue régulière : refaire, puis vérifier. La comparaison lui sert de professeur.",
"i": "On progresse vite quand on refait un bon modèle sans le regarder, puis qu'on compare.",
"v": "Essaie avec un paragraphe que tu aimes. Mythe corrigé : la foudre n'a pas frappé son cerf-volant, sinon il serait sans doute mort. Ne refais jamais cette expérience. Le savant Richmann a été tué en 1753 en étudiant la foudre.",
"q": "Que fait Franklin après avoir réécrit le texte ?",
"r": "Il le compare à l'original et corrige ses fautes."
},
{
"t": "Darwin : garder les faits qui dérangent",
"h": "Tom est sûr que son engrais est le meilleur. Il raconte ses bonnes récoltes et oublie les mauvaises. Charles Darwin connaissait ce piège. Dès qu'un fait contredisait ses idées, il le notait aussitôt. Il avait remarqué que ces faits-là s'oublient plus vite que les autres. Il prenait aussi son temps. Il a travaillé huit ans sur les balanes et leurs cousins, de petits animaux marins fixés aux rochers. La maladie lui a pris environ deux de ces années. Quand son grand livre sort en 1859, il a déjà réfléchi à beaucoup d'objections. C'est le doute d'Ibn al-Haytham, avec un carnet.",
"i": "Note tout de suite ce qui te donne tort, car ta mémoire préfère ce qui te donne raison.",
"v": "Ouvre une page « ce qui me contredit » et ajoute un fait cette semaine. Mythe corrigé : Darwin n'a pas tout compris en voyant les pinsons des Galápagos. C'est à son retour que l'ornithologue John Gould a identifié leurs espèces.",
"q": "Pourquoi Darwin note-t-il vite les faits contraires ?",
"r": "Parce qu'on les oublie plus facilement que les faits favorables."
},
{
"t": "Marie Curie : mesurer, puis suivre l'écart",
"h": "Sam pèse chaque sac de jetons. Un sac pèse plus lourd que prévu. Il ne hausse pas les épaules : il cherche ce qu'il contient. Marie Curie travaille ainsi. Avec un appareil précis, elle mesure les rayons émis par de nombreuses substances. Un minerai, la pechblende, en émet plus que son uranium ne l'explique. Elle suppose qu'un élément inconnu s'y cache. Avec Pierre Curie, elle annonce le polonium et le radium en 1898. Reste à isoler le radium. Il faut traiter des tonnes de minerai, dans un hangar. En 1902, elle obtient environ un dixième de gramme d'un sel de radium.",
"i": "Mesure toujours de la même façon, et suis l'écart que tu n'arrives pas à expliquer.",
"v": "Note une dépense chaque jour pendant deux semaines et cherche le chiffre surprenant. Mythe corrigé : elle n'a pas découvert la radioactivité. Henri Becquerel l'a observée en 1896. Ne copie pas ses risques : les radiations ont probablement causé sa mort.",
"q": "Quel écart met Marie Curie sur la piste d'un élément inconnu ?",
"r": "La pechblende émet plus de rayons que son uranium ne l'explique."
},
{
"t": "Ada Lovelace : tout découper en petits pas",
"h": "Léa confie sa recette à un aide très obéissant, mais qui ne devine rien. « Prépare la pâte » ne suffit pas. Il faut dire : verse la farine, ajoute l'eau, mélange, recommence. En 1843, Ada Lovelace fait cet effort pour une machine à calculer imaginée par Charles Babbage. La machine n'a jamais été construite entièrement. Lovelace publie pourtant un tableau d'opérations, étape par étape, pour un calcul difficile. Elle voit aussi plus loin : une telle machine pourrait traiter autre chose que des nombres, par exemple de la musique. Son tableau contient au moins une erreur. Même un travail brillant se relit.",
"i": "Tu comprends vraiment une tâche quand tu peux la découper en étapes sans rien laisser à deviner.",
"v": "Écris les étapes d'une tâche courante et fais-les suivre à la lettre par quelqu'un. Mythe corrigé : « première programmeuse » se discute. Babbage avait déjà écrit des programmes, restés non publiés. Celui de Lovelace est souvent présenté comme le premier publié.",
"q": "Pourquoi « prépare la pâte » ne suffit-il pas ?",
"r": "L'aide, comme une machine, a besoin de chaque étape précise."
},
{
"t": "Tesla : essayer d'abord dans sa tête",
"h": "Tom veut construire une grange. Avant de couper le bois, il l'imagine. Il ouvre la porte en pensée, fait entrer la charrette et voit qu'elle coince. Il corrige sans gaspiller une planche. Nikola Tesla racontait travailler ainsi. Il disait construire, modifier et faire tourner ses machines dans sa tête. En 1882, lors d'une promenade à Budapest, il aurait eu l'idée d'un moteur à champ magnétique tournant. C'est son propre récit, impossible à vérifier entièrement. Il a ensuite fabriqué de vrais moteurs. L'imagination prépare les étapes d'Ada Lovelace, mais seul l'essai réel tranche.",
"i": "Fais tourner ton idée dans ta tête pour trouver les défauts, puis vérifie en vrai.",
"v": "Avant un rendez-vous, déroule la scène et repère ce qui peut coincer. Mythe corrigé : Tesla n'a pas inventé le courant alternatif, plus ancien que lui. Il a inventé des moteurs qui l'utilisent. L'Italien Galileo Ferraris est arrivé séparément à une idée proche.",
"q": "Que trouve Tom en imaginant sa grange avant de la construire ?",
"r": "Un défaut : la charrette coince dans la porte."
},
{
"t": "Einstein : pousser un « et si » jusqu'au bout",
"h": "Malik demande à la classe : « Et si toutes les horloges du village n'étaient pas d'accord ? » On rit, puis on réfléchit. Albert Einstein aimait ce jeu sérieux. Il raconte que, vers 16 ans, il s'imaginait poursuivre un rayon de lumière. Que verrait-il ? L'image menait à une contradiction, et il l'a gardée en tête des années. Tesla imaginait des machines ; Einstein teste ici des règles. Il ne travaillait pas dans le vide. Il discutait avec des amis à Berne. En 1905, son article sur la relativité remercie l'un d'eux, Michele Besso.",
"i": "Pose un « et si », suis ses conséquences et cherche l'endroit où deux idées se contredisent.",
"v": "Pose un « et si » sur ton travail, puis raconte-le à un ami qui ose te contredire. Mythe corrigé : Einstein n'était pas nul en maths. Il a dit avoir maîtrisé le calcul différentiel et intégral avant 15 ans.",
"q": "Que cherche-t-on en poussant un « et si » jusqu'au bout ?",
"r": "L'endroit où deux idées se contredisent."
},
{
"t": "Turing : réduire le problème à l'essentiel",
"h": "Qu'est-ce que calculer ? La question semble immense. Imagine Malik devant une longue bande de papier divisée en cases. Il lit une case, écrit ou efface un signe, puis se déplace d'une case. Une petite liste de règles lui dit quoi faire. C'est tout. En 1936, Alan Turing montre que cette machine imaginaire peut suivre n'importe quelle méthode de calcul pas à pas. Il montre aussi que certains problèmes lui échappent. Comme Lovelace, il découpe en étapes. Comme Einstein, il expérimente en pensée. Puis il enlève tout ce qui est inutile. Un problème nu devient plus facile à comprendre.",
"i": "Face à un problème énorme, cherche sa version la plus simple qui garde l'essentiel.",
"v": "Réduis ton problème du moment à une seule phrase, puis au plus petit cas. Mythe corrigé : Turing n'a pas vaincu seul le code Enigma. Des mathématiciens polonais avaient ouvert la voie, et Gordon Welchman a amélioré sa machine.",
"q": "Quels gestes simples Malik répète-t-il sur la bande ?",
"r": "Lire une case, écrire ou effacer, puis se déplacer."
}
]
},
{
"t": "La vie d'avant",
"d": "Une journée sans électricité, sans vaccins, sans écriture.",
"l": [
{
"t": "Une journée sans champ ni boulangerie",
"h": "Imagine Tom il y a 20 000 ans. Il n'a ni champ, ni vache, ni maison fixe. Le matin, son groupe cueille, pêche ou suit des traces d'animaux. Chacun connaît des dizaines de plantes. Le soir, on partage autour du feu. Cette vie n'était pas un enfer, ni un paradis. Beaucoup d'enfants mouraient tôt. Puis, dans plusieurs régions du monde, des générations d'inconnus apprennent à semer. Un champ nourrit plus de monde sur la même terre. Mais si la récolte est mauvaise, tout le village a faim. En Europe, les premiers paysans étaient même souvent plus petits que les chasseurs d'avant.",
"i": "L'agriculture a nourri plus de monde, sans rendre aussitôt chaque vie plus facile.",
"v": "On dit que tout le monde mourait à 30 ans. C'est une moyenne, tirée vers le bas par les enfants morts. Chez des chasseurs-cueilleurs étudiés récemment, les adultes mouraient le plus souvent vers 70 ans.",
"q": "Quel danger apporte la vie qui dépend d'un champ ?",
"r": "Si la récolte est mauvaise, tout le village a faim."
},
{
"t": "Quand toute la mémoire était dans les têtes",
"h": "Imagine le village sans un seul mot écrit. Malik enseigne en racontant et en chantant, car le rythme aide à retenir. Pour connaître une vieille règle, Nora interroge les anciens. Si le dernier qui sait meurt, le savoir peut mourir avec lui. Ces gens n'étaient pas ignorants : ils retenaient de très longs récits. L'écriture a ensuite été inventée plusieurs fois, sans doute par beaucoup de mains. On la trouve en Mésopotamie, en Chine et en Amérique centrale. Dès lors, un mort peut encore parler aux vivants. Mais pendant des siècles, peu de gens savent lire. Ceux qui lisent gardent un pouvoir sur les autres.",
"i": "Écrire permet au savoir de survivre à celui qui le possède.",
"v": "Il y a environ 2 400 ans, Platon racontait déjà une crainte : l'écriture affaiblirait la mémoire. On dit la même chose des téléphones. Enregistre ou note le récit d'un ancien de ta famille : sans trace, il peut disparaître.",
"q": "Que risque le village si le dernier qui sait meurt ?",
"r": "Le savoir peut disparaître avec lui."
},
{
"t": "Le temps où un livre était un trésor",
"h": "Nora veut vérifier une phrase dans un livre. Nous sommes vers 1400, et le village n'en possède aucun. Elle marche jusqu'à l'abbaye, où un volume précieux est parfois attaché par une chaîne. Pourtant, son époque n'est pas ignorante : elle a des écoles, des universités et des copistes. Elle manque surtout de copies. La solution vient de plusieurs inventeurs. En Chine, vers 1040, Bi Sheng fabrique des caractères mobiles en terre cuite. En Corée, un livre est imprimé avec du métal en 1377. Vers 1450, Gutenberg et ses associés réussissent en Allemagne. Peu à peu, Nora peut comparer deux livres au lieu d'en croire un seul.",
"i": "Avoir plusieurs livres sous la main permet de comparer, donc de mieux vérifier.",
"v": "L'imprimerie a aussi répandu le pire. Un manuel de chasse aux sorcières, imprimé vers 1487, a été souvent réédité. Une étude de 2024 relie ses éditions à davantage de procès dans les villes voisines.",
"q": "Que manquait-il surtout à Nora vers 1400 ?",
"r": "Des copies : les livres existaient, mais ils étaient rares et chers."
},
{
"t": "L'eau claire qui rendait malade",
"h": "Chaque matin, Léa porte ses seaux au puits. L'eau est claire, alors elle la croit bonne. Mais une fosse pleine d'excréments fuit juste à côté. En 1832, une maladie de l'intestin, le choléra, tue plus de 18 000 personnes à Paris. Beaucoup accusent les mauvaises odeurs. À Londres, en 1854, le médecin John Snow note l'adresse des morts. Ils sont groupés autour d'une pompe. Le pasteur Whitehead enquête aussi et confirme. Ensuite, des ingénieurs comme Belgrand, à Paris, et des milliers d'ouvriers creusent des égouts et amènent de l'eau plus saine. Longtemps, pourtant, on rejette la saleté dans les fleuves, et l'aval en souffre.",
"i": "Séparer l'eau que l'on boit de l'eau sale a sauvé énormément de vies.",
"v": "Le Moyen Âge n'était pas entièrement sale : Paris comptait plus de vingt bains publics en 1292. À l'inverse, en 1954, plus de quatre logements français sur dix n'avaient pas l'eau courante. Le confort est récent.",
"q": "Qu'a remarqué John Snow en notant l'adresse des morts ?",
"r": "Ils étaient groupés autour d'une même pompe à eau."
},
{
"t": "Quand un bébé sur trois mourait",
"h": "Vers 1740, en France, près d'un bébé sur trois meurt avant son premier anniversaire. Léa a eu six enfants, et trois sont enterrés près de l'église. Elle les pleure autant que toi. Une simple coupure peut tuer, et l'on opère sans endormir. Trois aides changent tout. Contre la variole, on protège déjà en Chine et en Turquie, avant le vaccin de Jenner en 1796. Pour endormir, Long utilise l'éther en 1842, puis Morton le montre en public en 1846. Contre les bactéries, Fleming remarque une moisissure en 1928. Florey, Chain et Heatley en font un remède, la pénicilline.",
"i": "Vaccins, anesthésie et antibiotiques sont des victoires d'équipe, qui ont rendu la mort d'un enfant rare.",
"v": "En France, en 2024, environ un bébé sur 250 est mort avant un an. Mais des bactéries résistent aux antibiotiques trop utilisés. Cette résistance a causé environ 1,27 million de morts dans le monde en 2019.",
"q": "Qui a transformé la découverte de Fleming en remède ?",
"r": "Florey, Chain et Heatley, avec leur équipe."
},
{
"t": "Quatorze jours pour aller à Bordeaux",
"h": "En 1765, Tom part de Paris pour Bordeaux. En voiture à chevaux, le guide annonce quatorze jours. Il dort dans des auberges et chaque ville a sa propre heure, réglée sur le soleil. De meilleures routes réduisent déjà le voyage à cinq jours en 1780. Puis vient la vapeur. Newcomen l'utilise dès 1712 pour vider l'eau des mines. Watt améliore la machine. Trevithick, puis les Stephenson, la font rouler sur des rails. En 1853, un train relie Paris à Bordeaux en treize heures environ. Le poisson, les lettres et les gens voyagent plus vite. Mais les relais de chevaux ferment et des aubergistes perdent leur métier.",
"i": "Le train a rapproché les villes, et obligé tout un pays à vivre à la même heure.",
"v": "Une loi de 1891 impose l'heure de Paris à toute la France. Avant, il pouvait être midi dans une ville et pas encore dans une autre. Ta montre à l'heure exacte est un peu une fille du train.",
"q": "Pourquoi le voyage était-il déjà plus court en 1780, avant le train ?",
"r": "Les routes étaient meilleures."
},
{
"t": "Une soirée avant l'interrupteur",
"h": "Vers 1910, le soir tombe sur le village. Léa allume une lampe à pétrole, qui sent fort et peut mettre le feu. Il n'y a pas de réfrigérateur. Elle garde son beurre à la cave, sale la viande et achète peu à la fois. Pourtant, l'essentiel est déjà trouvé. Faraday a montré en 1831 qu'un aimant en mouvement peut créer un courant. Vers 1879, Swan en Angleterre et Edison aux États-Unis présentent des ampoules utilisables. Perkins, Harrison et Carré construisent des machines à froid. Restait à tirer des fils partout. En France, 7 000 communes ont le courant en 1919, et plus de 36 000 en 1938.",
"i": "Une invention change la vie quand elle arrive enfin jusqu'aux maisons ordinaires.",
"v": "En 1954, moins d'un foyer français sur dix avait un réfrigérateur. Vers 1970, c'était environ huit sur dix. Mais certains gaz de ces appareils abîmaient la couche d'ozone, notre écran solaire. Un accord mondial de 1987 a organisé leur abandon.",
"q": "Comment Léa gardait-elle sa nourriture sans réfrigérateur ?",
"r": "Elle utilisait la cave et le sel, et achetait peu à la fois."
},
{
"t": "La peur de manquer de pain",
"h": "Janvier 1709. Un froid terrible gèle les semences de Tom. Le prix du pain s'envole. Cette crise tue environ 600 000 personnes en France, selon l'historien Marcel Lachiver. Le problème revient souvent : une terre cultivée s'épuise, surtout en azote, un aliment des plantes. Le fumier aide, mais Tom en a trop peu. En 1909, Haber et Le Rossignol fabriquent de l'ammoniac avec l'azote de l'air. Bosch et Mittasch en font une industrie, avec une usine en 1913. On en tire des engrais. Avec les tracteurs, de meilleures semences et les transports, les récoltes grimpent. Mais l'ammoniac a aussi servi à fabriquer des explosifs pendant la guerre.",
"i": "Les engrais azotés aident à nourrir environ la moitié de l'humanité, mais leur excès pollue.",
"v": "En 1960, un ménage français consacrait environ 35 % de ses dépenses à l'alimentation. En 2014, c'était 20 %. Le revers se voit sur certaines plages bretonnes : les nitrates, surtout agricoles, y nourrissent des algues vertes.",
"q": "Que manque-t-il souvent à une terre qui s'épuise ?",
"r": "De l'azote, un aliment des plantes."
},
{
"t": "Tes droits ont une date de naissance",
"h": "Suis la famille de Nora. En 1870, sa trisaïeule de neuf ans peut encore garder les vaches au lieu d'aller en classe. En 1882, l'instruction devient obligatoire de 6 à 13 ans. En 1930, son arrière-grand-mère regarde les hommes voter sans elle. En 1935, un ouvrier qui s'arrête en été n'est le plus souvent pas payé. En 1936, après de grandes grèves, une loi accorde deux semaines de congés payés. Les Françaises obtiennent le vote en 1944 et votent en 1945. Cette année-là naît aussi la Sécurité sociale, organisée par Pierre Laroque et Ambroise Croizat. Tout le monde n'est pas couvert d'un coup.",
"i": "Des droits qui semblent naturels ont été demandés, discutés, puis écrits dans la loi.",
"v": "Beaucoup d'enfants allaient déjà à l'école avant 1882, et des assurances existaient avant 1945. La loi a élargi. Ces protections coûtent de l'argent, et leur financement se débat encore. Demande à un ancien quel droit il a vu naître.",
"q": "En quelle année les Françaises ont-elles voté pour la première fois ?",
"r": "En 1945, après avoir obtenu ce droit en 1944."
},
{
"t": "Seize mois pour avoir le téléphone",
"h": "En 1974, Ada veut le téléphone chez elle. En France, l'attente moyenne dépasse seize mois. Pour donner une nouvelle, elle écrit une lettre ou va à la cabine. Pour une information, elle ouvre un dictionnaire ou demande à Malik. Bell a pourtant breveté le téléphone en 1876, mais Gray et Meucci avaient travaillé sur la même idée. Les ordinateurs, eux, naissent dans les années 1940, dans plusieurs pays. En 1969, un réseau américain en relie quelques-uns. Cerf, Kahn et le Français Pouzin aident à définir la façon de les faire communiquer. En 1989, Tim Berners-Lee imagine le Web, des pages reliées par des liens.",
"i": "Internet est un assemblage d'idées venues de nombreuses personnes et de plusieurs pays.",
"v": "Internet est le réseau, le Web est un service qui l'utilise. On y gagne un savoir immense, mais aussi des arnaques et du temps avalé. Essaie une heure sans écran ce soir, et note ce qui te manque vraiment.",
"q": "Quelle est la différence entre Internet et le Web ?",
"r": "Internet est le réseau. Le Web est un ensemble de pages reliées qui l'utilise."
}
]
},
{
"t": "Les guerres",
"d": "Pourquoi elles commencent, comment un dictateur prend tout.",
"l": [
{
"t": "Peur, honneur, intérêt : pourquoi on se bat",
"h": "Tom et le fermier du village voisin veulent la même prairie. Chacun a besoin d'herbe : c'est l'intérêt. Chacun craint que l'autre s'arme en premier : c'est la peur. Tom a été insulté devant tous et refuse de céder : c'est l'honneur. Enfin, chacun se croit le plus fort : c'est le mauvais calcul. Pourtant, une bagarre coûterait plus cher que la prairie. Un partage serait meilleur pour les deux. Mais aucun ne croit la promesse de l'autre. Les guerres entre pays naissent souvent de ce mélange. La leçon « Pourquoi des pays se font la guerre » le disait déjà : à la fin, quelqu'un décide.",
"i": "On se bat souvent par peur, par intérêt ou par honneur, et parce qu'on se trompe sur ses chances.",
"v": "Il y a environ 2 400 ans, l'historien grec Thucydide citait déjà la peur, l'honneur et l'intérêt. Devant un conflit, cherche ces trois moteurs dans chaque camp. Demande-toi aussi qui croit gagner vite, et pourquoi. Comprendre un camp ne veut pas dire l'excuser.",
"q": "Pourquoi Tom et son voisin ne partagent-ils pas la prairie ?",
"r": "Aucun ne croit la promesse de l'autre, et chacun pense être le plus fort."
},
{
"t": "1914 : cinq semaines pour basculer",
"h": "Imagine deux familles fâchées, chacune avec des cousins qui ont promis de l'aider. Une dispute locale peut alors gagner tout le village. Le 28 juin 1914, un nationaliste serbe de Bosnie tue l'héritier d'Autriche-Hongrie à Sarajevo. L'Allemagne promet son soutien à l'Autriche-Hongrie. Celle-ci déclare la guerre à la Serbie le 28 juillet. La Russie soutient la Serbie et mobilise, c'est-à-dire qu'elle rassemble son armée. L'Allemagne déclare la guerre à la Russie le 1er août, puis à la France le 3. Elle envahit la Belgique, et le Royaume-Uni entre en guerre le 4. À chaque étape, des dirigeants pouvaient encore ralentir. Ils ont préféré le risque.",
"i": "En 1914, les alliances ont étendu la crise, mais ce sont des dirigeants qui ont choisi de ne pas l'arrêter.",
"v": "Les historiens débattent encore. Dans les années 1960, Fritz Fischer accuse surtout les dirigeants allemands. En 2012, Christopher Clark insiste sur des responsabilités partagées entre plusieurs capitales. D'autres lui reprochent de trop atténuer le rôle de l'Allemagne. Un débat sérieux compare des preuves.",
"q": "Comment une crise locale est-elle devenue européenne ?",
"r": "Par les alliances, les mobilisations et les choix risqués des dirigeants."
},
{
"t": "1939 : une guerre voulue, pas une fatalité",
"h": "Un homme du village menace ses voisins et réclame un jardin. On le lui donne pour avoir la paix. Il prend ensuite la maison. En 1919, le traité de Versailles impose à l'Allemagne vaincue des pertes de territoire et des paiements. Beaucoup d'Allemands se sentent humiliés. Après 1929, une crise économique mondiale jette des millions d'entre eux au chômage. Hitler exploite cette colère. Mais lui veut aussi conquérir des terres à l'Est. En mars 1938, il annexe l'Autriche. En septembre, à Munich, Londres et Paris lui cèdent une région de la Tchécoslovaquie, sans elle. En mars 1939, il occupe Prague. Le 1er septembre, il envahit la Pologne.",
"i": "Versailles et la crise ont aidé Hitler, mais rien n'était automatique : la guerre de 1939 est son choix.",
"v": "D'autres pays ont subi la crise de 1929 sans attaquer leurs voisins. Le 23 août 1939, Hitler et Staline signent un pacte, avec un accord secret pour se partager l'Europe de l'Est. La Seconde Guerre mondiale fait environ 60 à 80 millions de morts, surtout des civils.",
"q": "Pourquoi l'accord de Munich n'a-t-il pas sauvé la paix ?",
"r": "Hitler voulait conquérir davantage, et il a occupé Prague quelques mois plus tard."
},
{
"t": "La recette d'une dictature, étape par étape",
"h": "Les récoltes sont mauvaises et le village a peur. Un homme promet de tout régler, vite et seul. D'abord, il désigne un coupable : une famille, un quartier, des étrangers. Ensuite, ses amis en uniforme frappent ceux qui le contredisent. Des notables croient pouvoir le contrôler et lui donnent un poste. Une urgence arrive. Il demande alors des pouvoirs spéciaux, « pour quelque temps ». Il ferme le journal, remplace les juges, interdit les autres partis. Une police secrète surveille les voisins. À la fin, on vote encore, mais pour lui seul. Chaque étape semblait petite. Ensemble, elles ont supprimé tous les freins.",
"i": "Une dictature s'installe souvent par étapes : peur, coupable désigné, violence, pouvoirs spéciaux, puis fin des contrôles.",
"v": "L'ordre change selon les pays. Certains dictateurs arrivent par un coup d'État, une prise du pouvoir par la force. D'autres entrent par une porte légale, puis la ferment derrière eux. Les prochaines leçons montrent des cas réels. Essaie d'y repérer chaque étape.",
"q": "Que demande l'homme quand l'urgence arrive ?",
"r": "Des pouvoirs spéciaux, en disant qu'ils seront provisoires."
},
{
"t": "Hitler : détruire la démocratie de l'intérieur",
"h": "Un conseil de village confie les clés à un homme violent, en pensant le surveiller. C'est l'erreur de 1933. Aux élections de novembre 1932, le parti nazi obtient environ 33 % des voix, moins qu'en juillet. Mais le 30 janvier 1933, le président Hindenburg nomme Hitler chancelier, donc chef du gouvernement. Fin février, le Parlement brûle. Un décret suspend les libertés. En mars, les députés, sous pression, le laissent faire des lois seul. En juillet, son parti devient le seul autorisé. Hitler déclenche ensuite la guerre. Son régime assassine environ six millions de Juifs, environ 250 000 à 500 000 Roms et environ 250 000 à 300 000 personnes handicapées.",
"i": "Hitler a été nommé légalement, puis il a détruit la loi en quelques mois et conduit un génocide.",
"v": "Le 23 mars 1933, 94 députés sociaux-démocrates votent contre les pleins pouvoirs, malgré les miliciens nazis qui entourent le bâtiment. Les députés communistes, arrêtés ou en fuite, ne peuvent pas voter. La leçon « Les guerres mondiales et la Shoah » raconte le crime contre les Juifs d'Europe.",
"q": "Hitler a-t-il pris le poste de chancelier par la force ?",
"r": "Non, le président l'a nommé. Il a détruit la démocratie ensuite."
},
{
"t": "Staline : les nominations, puis la terreur",
"h": "Dans une mairie, celui qui distribue les postes finit par avoir des obligés partout. En 1922, Staline devient secrétaire général du Parti communiste, le seul parti autorisé en Union soviétique. Il place ses fidèles. Lénine, le fondateur du régime, meurt en 1924. Staline écarte alors ses rivaux un par un. Il prend de force les terres et les récoltes des paysans. La famine de 1931 à 1933 fait environ 5,5 à 8,7 millions de morts, dont environ 3,5 à 5 millions en Ukraine. En 1937 et 1938, sa police fusille environ 700 000 personnes. Des millions d'autres sont envoyées dans des camps de travail forcé, le Goulag.",
"i": "Staline a pris le contrôle du parti par les nominations, puis il a gouverné par la terreur et la faim.",
"v": "Environ 18 millions de personnes passent par le Goulag. Environ 1,5 à 1,7 million y meurent, selon les archives, peut-être davantage. L'Assemblée nationale française a reconnu en 2023 la famine d'Ukraine comme un génocide. Des historiens débattent encore de ce mot, pas du crime.",
"q": "Comment Staline s'est-il d'abord imposé dans le parti ?",
"r": "En plaçant ses fidèles aux postes importants, puis en écartant ses rivaux."
},
{
"t": "Mussolini et Franco : la menace et le coup de force",
"h": "Un chef peut obtenir la mairie en menaçant de l'attaquer. Un autre peut l'attaquer vraiment. En octobre 1922, les hommes armés de Mussolini marchent sur Rome. Le roi d'Italie cède et le nomme chef du gouvernement. En 1924, des fascistes assassinent le député Matteotti, qui dénonçait leurs fraudes. Dès 1925, Mussolini installe sa dictature. En Espagne, des généraux, dont Franco, se soulèvent en juillet 1936 contre la République élue. La guerre civile dure jusqu'au 1er avril 1939. Le camp de Franco exécute environ 100 000 à 200 000 personnes, pendant et après la guerre. L'autre camp en exécute environ 50 000. Franco dirige jusqu'à sa mort, en 1975.",
"i": "Mussolini a obtenu le pouvoir par l'intimidation, Franco par un coup d'État militaire et une guerre civile.",
"v": "L'armée de Mussolini utilise des gaz interdits en Éthiopie, en 1935 et 1936, y compris contre des civils. En 1938, il fait adopter des lois contre les Juifs. L'idée d'un dictateur italien « modéré » ne résiste donc pas aux faits.",
"q": "Quelle différence entre l'arrivée de Mussolini et celle de Franco ?",
"r": "Mussolini est nommé sous la menace. Franco gagne une guerre civile."
},
{
"t": "Mao et Pol Pot : quand personne n'ose dire non",
"h": "Un chef exige une récolte immense. Tom a peur et annonce un faux chiffre. Le chef prend alors sa part sur du grain qui n'existe pas. Mao proclame la République populaire de Chine le 1er octobre 1949. En 1958, il lance le « Grand Bond en avant », pour produire beaucoup plus, très vite. Des responsables gonflent les chiffres, et l'État saisit trop de grain. Ceux qui alertent sont punis. La famine fait environ 15 à 45 millions de morts, selon les estimations. À partir de 1966, sa Révolution culturelle pousse des jeunes à persécuter enseignants, responsables et voisins. Elle fait environ un à deux millions de morts.",
"i": "Quand dire la vérité est dangereux, le pouvoir ne voit plus ses erreurs, et la population en meurt.",
"v": "Au Cambodge, les Khmers rouges de Pol Pot prennent le pouvoir en avril 1975. Ils vident les villes et imposent le travail forcé. Jusqu'en janvier 1979, environ 1,5 à 2 millions de personnes meurent, près d'un quart du pays : exécutions, faim, maladies, épuisement.",
"q": "Pourquoi l'État chinois saisit-il trop de grain ?",
"r": "Des responsables, par peur ou par zèle, annoncent des récoltes trop grandes."
},
{
"t": "Obéir ou refuser",
"h": "On demande à un employé de mairie une liste de noms. Puis de tamponner des papiers. Puis de fermer les yeux. Il se dit que d'autres décident. Le 13 juillet 1942, en Pologne, un bataillon de policiers allemands reçoit l'ordre de fusiller les Juifs de Jozefow. Beaucoup sont des pères de famille ordinaires. Leur commandant propose aux plus âgés de ne pas participer. Au début, une douzaine d'hommes, sur près de 500, acceptent. Ils reçoivent d'autres tâches. Les autres obéissent. Environ 1 200 à 1 500 personnes sont assassinées. Pression du groupe, haine des Juifs, habitude d'obéir : les historiens débattent du poids de chaque cause.",
"i": "Des gens ordinaires peuvent participer au pire, et d'autres, tout aussi ordinaires, peuvent refuser.",
"v": "À Munich, Sophie et Hans Scholl distribuent des tracts contre Hitler. Ils sont exécutés le 22 février 1943. Autour du Chambon-sur-Lignon, en Haute-Loire, des habitants cachent plusieurs milliers de réfugiés, dont beaucoup de Juifs. Refuser peut coûter la vie, et peut en sauver.",
"q": "Que montrent les policiers qui ont refusé de tirer ?",
"r": "Que des hommes ordinaires pouvaient dire non, même si très peu l'ont fait."
},
{
"t": "Comment ça finit, et les signaux d'alerte",
"h": "Au village, une bagarre s'arrête quand un camp gagne, quand tous sont épuisés, ou quand un accord devient acceptable. Les guerres aussi. En 1945, l'Allemagne capitule, c'est-à-dire qu'elle se rend. Ailleurs, on négocie. Les dictatures tombent de plusieurs façons : défaite, révolte, coup d'État, mort du chef ou négociation. Le 25 avril 1974, des militaires renversent celle du Portugal, vieille de 48 ans. La foule les rejoint, et des élections libres suivent. Mais une dictature tombée peut être remplacée par une autre. Il faut ensuite reconstruire des juges, une presse et la confiance. Perdre ces freins va vite. Les rebâtir prend des années.",
"i": "Une dictature peut tomber, mais il est bien plus facile de protéger les freins au pouvoir que de les reconstruire.",
"v": "Surveille ces signaux, quel que soit le camp : un groupe traité de nuisible, la violence politique excusée, des juges ou journalistes menacés, une urgence sans fin, une élection perdue mais refusée. Un seul ne prouve pas une dictature. Plusieurs ensemble doivent t'alerter.",
"q": "La chute d'un dictateur suffit-elle à créer une démocratie ?",
"r": "Non. Une autre dictature peut suivre, et il faut reconstruire les freins au pouvoir."
}
]
},
{
"t": "L'IA",
"d": "Comment elle marche, lui parler, la reconstruire.",
"l": [
{
"t": "L'IA qui parle devine la suite",
"h": "Malik joue avec ses élèves. Il dit : « Le matin, Léa sort du four un bon... » Toute la classe crie : « Pain ! » Personne n'a réfléchi longtemps. Les enfants ont entendu tellement de phrases que la suite leur vient. Une IA comme ChatGPT ou Claude fait un jeu semblable. Elle calcule quels mots ont le plus de chances de suivre. Elle en choisit un, l'ajoute, puis recommence. Mot après mot, une réponse se construit. Pour deviner très bien, elle a dû apprendre des règles de langue, des faits et des façons de raisonner.",
"i": "Une IA de conversation écrit en choisissant, morceau après morceau, une suite probable.",
"v": "Le clavier de ton téléphone propose le mot suivant. C'est le même jeu, en bien plus petit. Une grande IA tient compte de toute la conversation, pas seulement des derniers mots.",
"q": "Comment une IA de conversation construit-elle sa réponse ?",
"r": "Elle calcule une suite probable, ajoute un morceau de mot, puis recommence."
},
{
"t": "Apprendre en se trompant",
"h": "Tom veut lancer une pierre dans un seau, les yeux bandés. Il rate. Nora lui dit : « Trop court, un peu à gauche. » Il corrige légèrement et relance. Après des milliers d'essais, il touche presque toujours. Une IA apprend ainsi. On lui montre un texte en cachant la suite. Elle devine et se trompe. On mesure l'erreur, puis on règle un tout petit peu ses boutons. Ces boutons sont des nombres, appelés paramètres. On recommence des milliards de fois. Personne n'écrit les réponses dedans : elles viennent des réglages.",
"i": "Entraîner une IA, c'est deviner, mesurer l'erreur, corriger un peu, et recommencer énormément.",
"v": "Tu peux copier la méthode : essaie, mesure l'écart, corrige une seule chose, recommence. Sans quelqu'un ou quelque chose pour te dire où tu rates, tu répètes surtout tes erreurs.",
"q": "Que règle-t-on après chaque erreur de l'IA ?",
"r": "Ses paramètres, des nombres qui sont comme de petits boutons."
},
{
"t": "Des boutons reliés entre eux",
"h": "Sam doit décider s'il prête de l'argent. Il écoute trois voisins. Il fait très confiance à Ada, un peu à Tom, presque pas à un bavard. Il additionne leurs avis selon cette confiance, puis il tranche. Un neurone artificiel fait ce calcul : il reçoit des nombres, donne plus ou moins de poids à chacun, puis transmet un résultat. Mets-en des milliers en rangées. La sortie d'une rangée nourrit la suivante. C'est un réseau de neurones. Le nom vient du cerveau, mais la ressemblance est lointaine. Ici, il n'y a que des nombres et des calculs.",
"i": "Un réseau de neurones est un immense calcul fait de petites décisions pondérées, rangées en couches.",
"v": "Le perceptron, un des premiers réseaux de ce genre, a été présenté par Frank Rosenblatt à la fin des années 1950. L'idée a donc attendu longtemps des ordinateurs et des données suffisants.",
"q": "Que fait un neurone artificiel avec les nombres qu'il reçoit ?",
"r": "Il leur donne plus ou moins de poids, les additionne et transmet un résultat."
},
{
"t": "Savoir à quel mot faire attention",
"h": "Nora lit une lettre : « Léa a donné le pain à Ada parce qu'elle avait faim. » Qui avait faim ? Pour répondre, Nora relie le mot « elle » aux autres mots. Elle comprend que c'est sans doute Ada. L'IA doit faire ce travail pour chaque mot. Une méthode appelée attention compare chaque mot aux autres et décide lesquels comptent le plus. Imagine des fils entre les mots, certains épais, d'autres très fins. En 2017, des chercheurs de Google ont présenté une machine bâtie sur cette idée : le transformeur. Les grandes IA de texte en descendent presque toutes.",
"i": "L'attention permet à l'IA de relier chaque mot aux mots qui l'éclairent.",
"v": "Dans ChatGPT, la lettre T vient de « transformer ». L'article de 2017 s'intitule « Attention Is All You Need », c'est-à-dire « l'attention est tout ce qu'il vous faut ».",
"q": "À quoi sert l'attention dans une IA de texte ?",
"r": "À repérer quels mots comptent le plus pour comprendre chacun des autres."
},
{
"t": "Du grand lecteur au bon assistant",
"h": "Imagine un élève qui a lu une bibliothèque gigantesque. Tu lui demandes : « Comment faire du pain ? » Il répond : « Et comment faire un gâteau ? » Il continue la liste au lieu de t'aider. C'est l'état d'une IA après son premier entraînement. Malik la reprend alors. Il lui montre des questions suivies de bonnes réponses. Puis des personnes comparent plusieurs réponses et disent laquelle est la meilleure. Parfois, une autre IA aide à juger. L'élève apprend à être utile, poli et prudent. Il apprend aussi les goûts de ceux qui le notent.",
"i": "Une IA devient un assistant grâce à une seconde éducation, faite d'exemples et de jugements.",
"v": "Cette éducation explique un défaut : l'IA a tendance à te donner raison, car les gens aiment ça. Demande-lui plutôt : « Quels sont les trois points faibles de mon idée ? »",
"q": "Que fait-on après la première phase de lecture ?",
"r": "On lui montre de bonnes réponses, puis on lui apprend lesquelles sont préférées."
},
{
"t": "Pourquoi elle invente avec aplomb",
"h": "Un voyageur demande son chemin à Tom. Tom ne connaît pas la route, mais il déteste se taire. Il répond d'un ton sûr : « Deuxième à droite ! » Le voyageur se perd. Une IA peut faire pareil. Elle fabrique une suite qui semble juste. Or une phrase fausse peut sembler très juste. Elle peut inventer une date, un livre ou une loi. On appelle cela une hallucination. Ce n'est pas un mensonge, car elle ne cherche pas à te tromper. Mais le résultat peut te coûter aussi cher.",
"i": "Le ton sûr d'une IA ne prouve rien : il faut vérifier ce qui compte.",
"v": "Pour la santé, l'argent ou le droit, demande la source, puis ouvre-la toi-même. Une source citée peut être inventée. Cette règle vaut aussi pour les leçons de cette appli.",
"q": "Pourquoi une IA peut-elle dire une chose fausse d'un ton sûr ?",
"r": "Elle produit une suite qui paraît juste, sans garantie qu'elle le soit."
},
{
"t": "Bien lui parler",
"h": "Nora dit à un artisan : « Fais-moi une table. » Il apporte une table de nuit. Elle en voulait une pour douze personnes. La faute est partagée. Une autre fois, elle précise : « C'est pour la salle de fête, douze places, en bois clair, pour samedi. Voici une photo de ce que j'aime. » Cette fois, c'est bon. Avec une IA, fais de même. Donne le but, la situation, un exemple et la forme voulue. Dis aussi ce que tu ne veux pas. Puis corrige : la première réponse est un brouillon.",
"i": "Une bonne demande contient un but, un contexte, un exemple et une forme attendue.",
"v": "Au lieu de « parle-moi de l'inflation », essaie : « Explique-moi l'inflation en 100 mots, avec un exemple de courses. Ensuite, pose-moi une question pour vérifier que j'ai compris. »",
"q": "Quels sont les quatre éléments d'une bonne demande ?",
"r": "Le but, le contexte, un exemple et la forme voulue."
},
{
"t": "S'en servir sans devenir paresseux",
"h": "Ada invente une charrette qui avance seule. Tom l'utilise pour porter ses sacs : il gagne du temps. Son fils l'utilise pour faire sa course du matin : il ne muscle plus rien. La même machine aide l'un et affaiblit l'autre. Avec l'IA, demande-toi si tu veux le résultat ou le progrès. Pour remplir un formulaire, laisse-la aider. Pour apprendre, essaie d'abord, même mal. Ensuite, demande-lui un indice ou une critique. Si elle fait tout l'effort, c'est elle qui s'exerce, pas toi.",
"i": "Pour apprendre avec l'IA, fais l'effort d'abord et demande de l'aide ensuite.",
"v": "Dans une expérience menée au lycée en Turquie, des élèves aidés par une IA ordinaire ont ensuite fait moins bien, sans elle, que ceux qui n'en avaient pas eu. Une version donnant des indices évitait l'essentiel de ce problème.",
"q": "Que faire avant de demander de l'aide à une IA quand tu apprends ?",
"r": "Essayer d'abord soi-même, même si le résultat est mauvais."
},
{
"t": "La reconstruire si tout s'éteint",
"h": "Une nuit, toutes les IA disparaissent. Nora réunit le village. « De quoi avons-nous besoin ? » Ada fait la liste. D'abord, du courant et des ordinateurs. Ensuite, beaucoup de textes. Puis un programme qui devine le mot suivant, mesure son erreur et se corrige. Enfin, du temps. Une petite IA tient sur un seul ordinateur. Elle fera des phrases maladroites. Une très grande demande des milliers de puces spécialisées et beaucoup d'argent. Le village ne peut pas fabriquer ces puces. Mais l'idée, elle, tient dans un cahier.",
"i": "Pour refaire une IA, il faut du courant, des puces, des textes et une recette que l'on peut apprendre.",
"v": "Certaines IA, dites à poids ouverts, se téléchargent. Une copie gardée sur un ordinateur assez puissant marche sans Internet. Dans l'atelier de ce chapitre, tu fabriques toi-même une version minuscule.",
"q": "Quels sont les ingrédients pour reconstruire une IA ?",
"r": "Du courant, des ordinateurs avec leurs puces, des textes, un programme d'apprentissage et du temps."
},
{
"t": "Ce qu'on ne sait pas encore",
"h": "Ada a construit un moulin géant. Il marche très bien, mais certains bruits l'étonnent. Elle connaît chaque pièce, pas toujours l'effet de toutes les pièces ensemble. Les chercheurs sont un peu dans ce cas. Ils connaissent les calculs d'une IA, mais ils expliquent encore mal pourquoi elle donne telle réponse. Ressent-elle quelque chose ? Rien ne le prouve, et la question est discutée. Va-t-elle remplacer des métiers ? Elle change déjà des tâches, mais personne ne connaît la suite exacte. Méfie-toi de ceux qui sont certains, dans un sens comme dans l'autre.",
"i": "On sait construire ces machines, mais on ne comprend pas encore tout ce qu'elles font.",
"v": "Quand tu lis une promesse ou une peur sur l'IA, pose trois questions. Qui parle ? Que gagne cette personne si je la crois ? Quel fait me ferait changer d'avis ?",
"q": "Qu'est-ce que les chercheurs expliquent encore mal ?",
"r": "Pourquoi une IA donne précisément telle réponse."
}
]
},
{
"t": "La confiance",
"d": "Tenir et avancer quand c'est dur.",
"l": [
{
"t": "La confiance se fabrique avec des preuves",
"h": "Léa veut faire goûter un nouveau pain à tout le village. Elle se répète qu'elle est géniale, mais son ventre reste noué. Alors elle cuit un seul pain, puis un autre le lendemain. Au dixième, ses mains savent quoi faire. Sa confiance ressemble à un mur, et chaque pain réussi pose une brique. En 1977, le psychologue Albert Bandura décrit cette idée. Se croire capable d'une tâche précise vient surtout de l'avoir déjà réussie. Voir les autres réussir et être encouragé aide aussi, mais souvent moins.",
"i": "On n'attend pas d'être sûr de soi pour agir : on agit en petit, et la confiance suit peu à peu.",
"v": "Prends une feuille et règle un minuteur sur 5 minutes. Écris trois choses difficiles que tu as déjà réussies. Pour chacune, note ce que tu as fait, pas ta chance. Garde cette feuille : c'est ton cahier de preuves.",
"q": "Selon Bandura, d'où vient surtout la confiance pour une tâche ?",
"r": "Du fait de l'avoir déjà réussie, même en petit."
},
{
"t": "Découper la montagne en marches",
"h": "Tom doit remettre en état un champ plein de pierres. Quand il regarde tout le champ, il a envie de rentrer. Il plante donc un piquet à dix pas et nettoie seulement jusque-là. Puis il déplace le piquet. Chaque soir, il voit une bande propre : une preuve de plus dans son cahier. En 1981, Bandura et Dale Schunk ont testé cela avec des enfants en difficulté en calcul. Ceux qui visaient de petits buts proches ont mieux progressé que ceux qui visaient un seul but lointain.",
"i": "Un petit but proche, que tu peux finir aujourd'hui, te donne une preuve dès ce soir.",
"v": "Choisis une tâche que tu repousses. Écris une première marche faisable en 5 minutes, comme ouvrir le document et écrire le titre. Fais-la maintenant. Ensuite, coche-la dans ton cahier de preuves.",
"q": "Pourquoi Tom plante-t-il un piquet à dix pas ?",
"r": "Pour avoir un but proche, qu'il peut atteindre et voir le jour même."
},
{
"t": "Le trac est une alarme, pas un ordre",
"h": "Le village a une cloche d'alarme très sensible. Elle sonne pour un incendie, mais aussi pour une tartine brûlée. Ton corps a la même. Avant un moment important, le cœur cogne et les mains deviennent moites. L'alarme dit que cela compte pour toi, pas que tu vas échouer. Ada tremble avant de montrer sa machine. Elle ne cherche pas à éteindre la cloche. Elle fait une première marche : la montrer à une seule personne. À force d'essais sans catastrophe, la cloche sonne souvent moins fort.",
"i": "Tu peux avoir peur et avancer quand même, par petites doses.",
"v": "Pense à une situation qui te fait peur, sans danger réel. Écris cinq étapes, de la plus facile à la plus dure. Fais la première aujourd'hui, en moins de 10 minutes. Exemple : demander l'heure à un passant.",
"q": "Que fait Ada au lieu d'attendre que sa peur disparaisse ?",
"r": "Elle commence par une petite étape : montrer sa machine à une seule personne."
},
{
"t": "Rater, regarder, recommencer",
"h": "Le pain de Léa sort plat. Elle peut dire « je suis nulle » et fermer le four. Elle peut aussi chercher : levure trop vieille, eau trop chaude ? Elle change une seule chose et recommence. Croire que l'on peut progresser s'appelle l'état d'esprit de développement, une idée de la psychologue Carol Dweck. Mais ce n'est pas une baguette magique. Chez des élèves américains en difficulté, une courte séance n'a relevé la moyenne, notée sur 4, que d'environ 0,1 point. Des chercheurs contestent même cet effet. Y croire ne suffit donc pas : il faut aussi changer de méthode.",
"i": "Une erreur devient utile quand tu changes quelque chose à l'essai suivant.",
"v": "Prends un raté récent et peu grave. En 5 minutes, écris trois lignes : ce qui s'est passé, une cause possible, une seule chose à changer. Note ensuite le jour et l'heure de ton prochain essai.",
"q": "Que fait Léa après avoir cherché pourquoi son pain est plat ?",
"r": "Elle change une seule chose, puis elle recommence."
},
{
"t": "Te parler comme à un ami",
"h": "Un élève de Malik rate sa dictée. Malik ne lui dit pas « tu es bête ». Il ne ment pas non plus en disant « c'est parfait ». Il dit : « C'est raté aujourd'hui. Regardons ces deux fautes. » Le soir, Malik rate son repas et se traite d'idiot. Pourquoi serait-il plus dur avec lui-même ? Dans des expériences, des chercheurs ont demandé à des gens de se parler avec leur prénom. Avant un discours, cela semblait réduire leur détresse. L'effet n'est pas garanti, mais l'essai est gratuit.",
"i": "Parle-toi comme un bon instituteur : avec vérité, sans insulte, et avec une suite à faire.",
"v": "Écris une phrase dure que tu te dis souvent. Réécris-la en 5 minutes avec ton prénom, un fait et une action. Exemple : « Karim, tu as raté cet appel. Prépare deux phrases et rappelle demain. »",
"q": "Quelles sont les deux choses que Malik évite de dire à son élève ?",
"r": "Une insulte et un mensonge gentil."
},
{
"t": "Tenir longtemps sans se casser",
"h": "Tom laboure un champ dur. Le premier jour, il force jusqu'à la nuit et se blesse le dos. L'année suivante, il fait deux heures chaque matin, puis se repose. Son champ avance mieux. La psychologue Angela Duckworth appelle « grit », un mot anglais, la passion et la persévérance pour un but lointain. Ce mélange compte, mais n'explique pas tout. Une grande synthèse publiée en 2017 trouve un lien modeste avec la réussite. La méthode, la santé, l'argent et l'aide comptent aussi. Et si le champ n'est que du rocher, changer de champ est intelligent.",
"i": "Tenir, c'est garder un effort que tu peux répéter, et savoir changer de route quand il le faut.",
"v": "Pour un projet difficile, écris ta dose minimale : 5 minutes par jour, par exemple. Note l'heure et le lieu. Ajoute une date de bilan dans un mois pour décider : continuer, changer de méthode ou arrêter.",
"q": "Pourquoi Tom avance-t-il mieux la deuxième année ?",
"r": "Il fait un effort régulier qu'il peut répéter, avec du repos."
},
{
"t": "Demander de l'aide est une force",
"h": "La charrette de Sam est coincée dans la boue. Il pousse seul pendant une heure, par fierté. Tom passe et ne dit rien, car il croit que Sam se débrouille. Sam finit par demander : « Peux-tu pousser à gauche ? » Deux minutes plus tard, la charrette sort. Dans une étude de 2008, les gens sous-estimaient souvent les chances d'obtenir un oui à une demande directe. Pour certains poids, il faut un métier. Si une tristesse ou une angoisse dure ou t'empêche de vivre normalement, parles-en à un médecin ou à un psychologue.",
"i": "Une demande claire et précise donne aux autres une vraie chance de t'aider.",
"v": "Envoie aujourd'hui un message à une personne : « Peux-tu m'aider à faire ceci, 10 minutes, tel jour ? » En France, si tu as des idées suicidaires, appelle le 3114, gratuit, jour et nuit. En danger immédiat, appelle le 15.",
"q": "Pourquoi Tom n'aide-t-il pas Sam tout de suite ?",
"r": "Il croit que Sam se débrouille, car Sam n'a rien demandé."
},
{
"t": "Oser parler devant les autres",
"h": "Nora doit parler devant les 100 habitants. Elle imagine 200 yeux qui comptent ses erreurs. En réalité, l'un pense à sa soupe et l'autre à ses vaches. En 2000, des chercheurs ont fait porter à des étudiants un tee-shirt gênant. Ils pensaient que bien plus de gens l'avaient remarqué qu'en réalité. Nora s'entraîne donc par marches : seule, devant Léa, puis devant cinq voisins. Elle apprend sa première phrase et une seule idée. Le jour venu, sa voix tremble un peu. Le message passe quand même.",
"i": "Les autres te regardent moins que tu ne le crois, et parler s'apprend en parlant.",
"v": "Choisis une idée de cette application. Enregistre-toi une minute avec ton téléphone : l'idée, un exemple, une conclusion. Écoute-toi une fois et améliore un seul point. Recommence. Demain, explique-la à un proche.",
"q": "Comment Nora se prépare-t-elle à parler devant tout le village ?",
"r": "Par étapes : seule, devant Léa, puis devant cinq voisins."
},
{
"t": "Trier la critique et la moquerie",
"h": "Ada présente sa pompe sur la place. Tom lui dit : « Elle fuit près du joint. » Un autre ricane : « Tu es ridicule. » Ada prend deux paniers. Dans le premier, elle met la phrase de Tom, car elle parle de la pompe et peut servir. Dans le second, elle met la moquerie, car elle n'apprend rien. La moquerie pique quand même, et c'est normal. En 1996, une grande synthèse a montré que plus d'un tiers des commentaires étudiés faisaient baisser les résultats. Un commentaire aide souvent mieux quand il parle de la tâche, pas de la personne.",
"i": "Garde ce qui t'aide à corriger ton travail, et ne laisse pas une moquerie décider de ta valeur.",
"v": "Écris une critique reçue. Souligne ce qui parle d'un fait précis, puis choisis une correction. Contre une moquerie, répète à voix haute : « Qu'est-ce que je peux améliorer, précisément ? » Si les attaques se répètent, garde les preuves et parles-en.",
"q": "Pourquoi Ada garde-t-elle la phrase de Tom ?",
"r": "Elle parle d'un défaut précis de la pompe, qu'Ada peut réparer."
},
{
"t": "Repartir après une mauvaise journée",
"h": "Lundi, tout va mal chez Léa. Le four s'éteint, un client râle, et elle saute son entraînement de lecture. Le soir, elle pense : « J'ai tout gâché. » Pourtant, son mur a toujours ses briques. Un jour sans brique ne fait pas tomber le mur. Une étude sur les habitudes, publiée en 2010, va dans ce sens. Manquer une seule fois ne changeait presque rien, mais manquer très souvent gênait. Mardi, Léa ne cherche pas à tout rattraper. Elle relit son cahier de preuves et pose une petite brique.",
"i": "Une mauvaise journée est une journée, pas un verdict : l'important est de reprendre en petit.",
"v": "Ce soir, prends 5 minutes. Écris ce qui a été dur, une chose qui a tenu, et une action de 5 minutes pour demain. Si le mal-être revient presque chaque jour pendant deux semaines, consulte un médecin.",
"q": "Que fait Léa le mardi au lieu de tout rattraper ?",
"r": "Elle relit ses preuves et reprend avec une petite action."
}
]
},
{
"t": "Les créations",
"d": "Des objets nés d'une idée ou d'un accident.",
"l": [
{
"t": "La roue, ou le génie de l'essieu",
"h": "Tom veut porter vingt sacs de grain au moulin. Sur le dos, il lui faut vingt trajets. Il y a environ 5 500 ans, des charges se mettent à rouler, presque en même temps, en Europe et au Proche-Orient. Personne ne sait qui a commencé. Un rond qui roule, c'est facile à imaginer. Le plus dur est l'essieu, la barre qui relie les roues. Trop serré, il bloque. Trop lâche, il tremble. Une fois bien ajusté, la charge ne frotte plus par terre. Tom fait alors un seul trajet, à condition d'avoir un chemin et un animal.",
"i": "La roue n'est utile qu'avec un essieu précis, un chemin et une force pour tirer.",
"v": "L'ancien Mexique fabriquait de petites figurines à roulettes, mais pas de chariots. Les spécialistes l'expliquent souvent par le relief et l'absence de bêtes de trait. Une bonne idée attend parfois ce qui l'entoure.",
"q": "Quelle est la partie la plus difficile à réussir ?",
"r": "L'essieu, qui ne doit être ni trop serré ni trop lâche."
},
{
"t": "Le verre, du sable qui oublie de se ranger",
"h": "Léa sort du four un pain doré. Il y a plus de 4 000 ans, d'autres fours ont donné une surprise brillante : des perles de verre. On ignore qui a réussi le premier. La Mésopotamie est souvent citée, l'Égypte aussi. Pourquoi en faire ? D'abord pour imiter des pierres précieuses, pas pour boire. Voici le secret. Le sable fond vers 1 700 °C, trop chaud pour ces fours. Des cendres de plantes l'aident à fondre plus tôt. En refroidissant, la matière n'a pas le temps de se ranger. Elle se fige en désordre, comme une foule surprise par un arrêt.",
"i": "Le verre est un solide dont la matière s'est figée en désordre.",
"v": "On raconte que les vieux vitraux sont plus épais en bas parce que le verre coule. C'est faux. Les vitres anciennes sortaient irrégulières de l'atelier. À température ordinaire, le verre ne coule pas de façon visible, même en mille ans.",
"q": "À quoi servaient les premiers objets en verre ?",
"r": "À faire des perles qui imitaient des pierres précieuses."
},
{
"t": "Le savon, une main dans l'eau, l'autre dans le gras",
"h": "Léa a les mains pleines de beurre. L'eau glisse dessus sans rien emporter. Il y a plus de 4 000 ans, en Mésopotamie, on mélangeait déjà du gras et des cendres. Des tablettes en parlent, notamment pour laver la laine. Personne ne connaît l'inventeur. L'histoire romaine du mont Sapo, elle, est une légende. Comment ça marche ? Le gras et les cendres se transforment ensemble en savon. Chacune de ses molécules, des morceaux minuscules, a deux bouts. L'un aime l'eau, l'autre aime le gras. Beaucoup de molécules entourent la saleté, puis l'eau emporte le tout. Le savon sert donc d'intermédiaire.",
"i": "Le savon relie l'eau et le gras, qui d'habitude refusent de se mélanger.",
"v": "Pline, un auteur romain, parle du savon des Gaulois : ils s'en servaient pour rougir leurs cheveux. Pour tes mains, le temps compte. Frotte une trentaine de secondes, pouces et ongles compris, puis rince bien.",
"q": "Pourquoi l'eau seule n'enlève-t-elle pas le beurre ?",
"r": "Parce que l'eau et le gras ne se mélangent pas."
},
{
"t": "Le béton, une pierre que l'on verse",
"h": "Ada rêve d'une maison en pierre, mais tailler chaque bloc prend des mois. Les Romains ont trouvé mieux, il y a plus de 2 000 ans. Ils mélangent de la chaux, faite de calcaire cuit, avec des cendres de volcan et des cailloux. D'autres peuples utilisaient déjà des mélanges voisins. Pourquoi ? Pour bâtir vite, grand, et même dans la mer. Le mélange se verse comme une pâte à gâteau. Mais il ne durcit pas en séchant. L'eau réagit avec la poudre et forme de petits cristaux qui s'accrochent entre eux. À Rome, la coupole du Panthéon tient encore, sans barres de fer.",
"i": "Le béton durcit parce que l'eau réagit avec la poudre, pas parce qu'il sèche.",
"v": "Une étude de 2023 propose que des grains de chaux aidaient le béton romain à refermer ses fissures. Chez nous, le béton armé doit beaucoup à un jardinier, Joseph Monier, qui renforçait ses bacs à fleurs. Il dépose un brevet en 1867.",
"q": "Pourquoi le béton durcit-il ?",
"r": "L'eau réagit avec la poudre et forme des cristaux accrochés entre eux."
},
{
"t": "Le papier, une soupe de vieux chiffons",
"h": "Malik écrit sur une planche de bois. C'est lourd, et la soie coûte trop cher. La Chine connaît ce problème il y a 2 000 ans. En l'an 105, un haut serviteur du palais, Cai Lun, présente à l'empereur un bon procédé. On lui attribue souvent l'invention. Pourtant, des fragments plus anciens ont été retrouvés. Il a sans doute amélioré une idée existante. La recette est étonnante : écorces, vieux chiffons et filets de pêche, écrasés dans l'eau. On plonge un tamis, on le relève, l'eau s'écoule. Les fils végétaux restent emmêlés. En séchant, ils s'accrochent tout seuls, presque sans colle.",
"i": "Une feuille de papier est un tapis de fils végétaux emmêlés, puis séchés.",
"v": "Pendant des siècles, l'Europe a fait son papier avec de vieux vêtements. En 1719, le savant Réaumur remarque que des guêpes fabriquent le leur avec du bois. Le papier de bois se développe après 1844. Regarde une feuille déchirée : ses fils dépassent.",
"q": "Avec quoi fabriquait-on les premiers papiers chinois ?",
"r": "Avec des écorces, de vieux chiffons et des filets de pêche."
},
{
"t": "La boussole, d'abord pour choisir une bonne place",
"h": "Tom rentre des champs dans le brouillard. Il ne voit ni le clocher ni le soleil. Une petite aiguille pourrait le guider. En Chine, il y a environ 2 000 ans, une pierre aimantée sert d'abord à la divination. Elle aide aussi à bien placer les maisons et les tombes. Les marins chinois l'utilisent vers le début du XIIe siècle. L'Europe en parle vers 1190, et l'on ignore si l'idée a voyagé. Comment ça marche ? Le fer liquide qui bouge au cœur de la Terre en fait un immense aimant, assez faible. L'aiguille, légère et aimantée elle aussi, s'aligne simplement sur lui.",
"i": "La boussole marche parce que la Terre entière se comporte comme un aimant.",
"v": "En chinois, la boussole s'appelle « l'aiguille qui montre le sud ». Et son nord n'est pas tout à fait celui des cartes. Il se déplace même un peu chaque année. Garde ton téléphone loin d'une boussole : ses aimants la trompent.",
"q": "À quoi servait d'abord la pierre aimantée en Chine ?",
"r": "À la divination et au choix de l'emplacement des maisons et des tombes."
},
{
"t": "Les lunettes, un inventeur que l'on a perdu",
"h": "À 50 ans, Malik ne lit plus les petites lettres. Au Moyen Âge, il aurait peut-être dû quitter son métier. Vers 1286, en Italie, quelqu'un fixe deux verres bombés devant les yeux. Qui ? Mystère. Un moine, Giordano da Pisa, dit dans un sermon de 1306 avoir parlé à l'inventeur. Il ne donne pas son nom ! Plus tard, un faux a même servi à désigner un Florentin. Avec l'âge, la lentille de l'œil devient raide et voit mal de près. Le verre bombé plie la lumière avant elle. Il fait une partie du travail, et l'image redevient nette.",
"i": "Une paire de lunettes plie la lumière pour aider un œil qui n'y arrive plus seul.",
"v": "Les premières lunettes n'avaient pas de branches : on les tenait ou on les pinçait sur le nez. Les branches se répandent au XVIIIe siècle. Si tu éloignes ton livre pour lire, parles-en à un professionnel de la vue.",
"q": "Pourquoi le nom de l'inventeur est-il inconnu ?",
"r": "Le moine qui disait l'avoir rencontré n'a pas donné son nom."
},
{
"t": "Le plastique, né d'une boule de billard",
"h": "Au café du village, Sam joue au billard. Vers 1860, les belles boules sont en ivoire, donc en défense d'éléphant. L'ivoire devient cher. Un fabricant américain promet 10 000 dollars pour un remplaçant. John Hyatt cherche et met au point le celluloïd, tiré du coton. Il ne semble jamais avoir touché le prix. Parkes, en Angleterre, avait déjà ouvert la voie. En 1907, Baekeland crée la bakélite, entièrement artificielle. Le secret tient en un mot : la chaîne. De petits morceaux s'attachent par milliers, comme des perles sur un fil. Selon la chaîne, on obtient un sac souple ou un casque dur.",
"i": "Un plastique est fait de très longues chaînes de petits morceaux répétés.",
"v": "La même solidité pose problème : beaucoup de plastiques durent très longtemps dans la nature. Selon une étude de 2017, environ 9 % seulement des déchets plastiques produits jusqu'en 2015 avaient été recyclés. Réutiliser un objet reste donc précieux.",
"q": "Que voulait-on remplacer dans les boules de billard ?",
"r": "L'ivoire, qui venait des défenses d'éléphant."
},
{
"t": "Le code-barres, dessiné dans le sable",
"h": "À la caisse, Léa tape chaque prix à la main. La file s'allonge et les erreurs aussi. Vers 1949, l'Américain Joseph Woodland cherche une solution sur une plage. Il connaît le morse, un alphabet de points et de traits. Il pose ses doigts dans le sable et tire. Les points deviennent des lignes fines, les traits des lignes épaisses ! Avec Bernard Silver, il obtient un brevet en 1952. Mais la bonne lumière manque encore. George Laurer dessine ensuite le code moderne. Un laser balaie les barres. Le noir avale la lumière, le blanc la renvoie. L'appareil y lit un numéro.",
"i": "Un code-barres est un numéro écrit pour une machine, en noir et en blanc.",
"v": "Le premier article vendu ainsi fut un paquet de chewing-gums, dans l'Ohio, le 26 juin 1974. Le prix n'est pas dans les barres. La caisse le cherche avec le numéro. Vérifie donc ton ticket : le rayon et la caisse peuvent différer.",
"q": "Que contiennent les barres : le prix ou un numéro ?",
"r": "Un numéro, qui permet à la caisse de retrouver le prix."
},
{
"t": "Le Post-it, une colle ratée qui attendait son problème",
"h": "Ada voulait une colle très forte. Elle obtient une colle qui tient à peine. À la poubelle ? En 1968, le chimiste Spencer Silver vit cette aventure chez 3M, une entreprise américaine. Il trouve sa colle étrange et en parle pendant des années. Personne ne sait quoi en faire. Vers 1974, son collègue Art Fry chante dans une chorale. Ses marque-pages tombent sans cesse de son livre. Il pense alors à la colle de Silver. Elle est faite de petites boules qui touchent le papier par endroits seulement. La feuille tient, mais se décolle sans rien arracher. La vente nationale commence en 1980.",
"i": "Un échec devient parfois une invention quand quelqu'un d'autre y reconnaît son problème.",
"v": "La couleur jaune viendrait elle aussi du hasard : le laboratoire voisin n'avait que ce papier sous la main. Raconte tes ratés autour de toi. La personne qui en a besoin travaille peut-être deux bureaux plus loin.",
"q": "Quel problème Art Fry voulait-il résoudre ?",
"r": "Ses marque-pages tombaient de son livre de chant."
}
]
},
{
"t": "Les mécanismes",
"d": "Ce qu'il y a dans les machines autour de toi.",
"l": [
{
"t": "Le bâton et la roue",
"h": "Tom veut déplacer un rocher. Il glisse une barre dessous, l'appuie sur une pierre et pousse au bout. Le levier est si vieux que personne n'en connaît l'inventeur. Archimède en a étudié la règle il y a environ 2 200 ans. Pourquoi ça aide ? Tu pousses moins fort, mais sur un plus long chemin. Rien n'est gratuit. La roue est bien plus récente, vers 3500 avant notre ère. Son lieu de naissance reste discuté. Elle remplace un frottement au sol par un petit frottement autour de l'axe. Le difficile n'était pas le rond, mais l'axe bien ajusté.",
"i": "Une machine simple échange de la force contre de la distance, sans rien créer.",
"v": "La plus vieille roue en bois connue, trouvée près de Ljubljana, a plus de 5 000 ans. Chez toi, pousse une porte près des gonds, puis près de la poignée. Tu sentiras le levier.",
"q": "Que paies-tu en échange d'une force plus petite avec un levier ?",
"r": "Un chemin plus long à parcourir."
},
{
"t": "La serrure et ses petites goupilles",
"h": "Léa ferme sa boulangerie et part tranquille. Des serrures en bois existaient déjà au Proche-Orient antique, il y a au moins 2 700 ans. L'Égypte est souvent citée, mais les dates sont discutées. Le besoin est simple : protéger sans payer un gardien. Le principe a peu changé. De petites tiges, les goupilles, tombent dans la partie qui tourne et la bloquent. Chaque creux de la clé soulève une tige à la bonne hauteur. Quand toutes sont bien alignées, la serrure tourne. Au XIXe siècle, l'Américain Linus Yale et son fils en font la petite clé plate moderne.",
"i": "Une clé est un message en métal : la bonne suite de hauteurs, et tout se débloque.",
"v": "Une photo nette de ta clé peut suffire à la copier, car ses creux sont le code. Évite donc de la montrer en ligne, surtout le jour où tu annonces ton emménagement.",
"q": "Qu'est-ce qui empêche la serrure de tourner sans la bonne clé ?",
"r": "De petites tiges, les goupilles, mal alignées."
},
{
"t": "Découper le temps en tranches",
"h": "Avant l'horloge, Malik sonne l'école en regardant le soleil. S'il pleut, il devine. En Chine, vers 1090, Su Song bâtit une grande horloge à eau. En Europe, vers la fin du XIIIe siècle, apparaissent des horloges à poids, utiles aux prières et aux villes. Mais un poids qui tombe accélère. Il faut donc le retenir, puis le lâcher, à petits coups. C'est le rôle de l'échappement. Le tic-tac, c'est lui. En 1656, Huygens lui ajoute un pendule, qui bat presque toujours au même rythme. L'erreur passe d'environ un quart d'heure à moins d'une minute par jour.",
"i": "Une horloge, c'est une force retenue et quelque chose qui bat régulièrement.",
"v": "Dans une montre à quartz, le pendule est un minuscule cristal. L'électricité le fait vibrer 32 768 fois par seconde. Un circuit divise ce nombre par deux, quinze fois de suite, et obtient une seconde.",
"q": "Pourquoi faut-il retenir le poids d'une horloge ?",
"r": "Parce qu'un poids qui tombe librement accélère."
},
{
"t": "Le tuyau tordu des toilettes",
"h": "Au village, les toilettes sentaient mauvais, et l'odeur remontait par le tuyau. En 1596, l'Anglais John Harington décrit une cuvette avec chasse d'eau. Il en installe une pour la reine Élisabeth Ire. L'idée reste rare, faute d'égouts et d'eau courante. En 1775, l'horloger Alexander Cumming brevette un détail génial : un tuyau en S. Un peu d'eau reste dans le coude et bouche le passage aux gaz. Quand tu tires la chasse, l'eau arrive d'un coup et remplit le coude. Selon le modèle, elle pousse le contenu de la cuvette ou l'aspire comme une paille.",
"i": "Un simple bouchon d'eau dans un tuyau tordu a rendu les toilettes possibles à l'intérieur.",
"v": "Une douche peu utilisée sent l'égout ? L'eau de son coude s'est souvent évaporée. Fais couler l'eau un instant. Et non, le plombier Thomas Crapper n'a pas inventé les toilettes : il les a vendues et améliorées.",
"q": "À quoi sert l'eau qui reste dans le tuyau en S ?",
"r": "À empêcher les gaz et les odeurs de remonter."
},
{
"t": "Le frigo ne fabrique pas de froid",
"h": "Mouille ta main et souffle dessus : elle refroidit. L'eau qui s'évapore emporte de la chaleur. Avant le frigo, Léa achetait de la glace coupée en hiver. Elle fondait et manquait l'été. Vers 1834, Jacob Perkins brevette une machine qui réutilise sans fin le même liquide. Dans les tuyaux du frigo, ce liquide s'évapore et prend la chaleur des aliments. Un compresseur serre ensuite le gaz, qui devient très chaud. Derrière l'appareil, il rend sa chaleur à la cuisine et redevient liquide. Puis il se détend, refroidit, et le tour recommence. Le froid, c'est juste de la chaleur partie ailleurs.",
"i": "Un frigo est un déménageur : il prend la chaleur dedans et la dépose dehors.",
"v": "Laisser le frigo ouvert réchauffe donc la cuisine. Autre surprise : Einstein et Leo Szilard ont breveté un frigo sans pièce mobile, en 1930. Les gaz de l'époque étaient dangereux en cas de fuite.",
"q": "Où va la chaleur retirée des aliments ?",
"r": "Dans la cuisine, derrière l'appareil."
},
{
"t": "L'homme qui fit couper sa corde",
"h": "Nora habite au dernier étage et maudit l'escalier. Les treuils existent depuis l'Antiquité, mais une corde peut casser. Peu de gens osent monter dessus. En 1854, à New York, Elisha Otis monte sur une plateforme devant la foule. Il fait couper la corde. La plateforme descend à peine, puis s'arrête. Un ressort a poussé des crochets dans les rails. Il ne vendait pas la montée, mais la confiance. Aujourd'hui, un moteur n'a presque rien à soulever. À l'autre bout des câbles pend un contrepoids, aussi lourd qu'une cabine à moitié pleine. C'est une balançoire bien équilibrée.",
"i": "L'ascenseur n'a changé les villes que le jour où sa chute est devenue presque impossible.",
"v": "Dans une école de New York, commencée en 1853, Peter Cooper a fait prévoir le trou de l'ascenseur avant même l'ascenseur. Il l'a voulu rond. Son fils y a installé une cabine ronde. Une cabine carrée l'a remplacée, puis une ronde est revenue en 1972.",
"q": "Pourquoi le moteur d'un ascenseur force-t-il peu ?",
"r": "Un contrepoids équilibre la cabine."
},
{
"t": "Quatre temps pour avancer",
"h": "Pose un couvercle sur une casserole qui bout : il saute. Une chaleur enfermée pousse. La machine à vapeur brûlait son charbon dehors, dans une lourde chaudière. Des inventeurs ont voulu brûler le carburant dedans, plus près du mouvement. Lenoir y parvient en 1860, Beau de Rochas décrit les quatre temps, Otto les fait bien tourner en 1876. Dans un cylindre, un piston monte et descend. Un, il aspire l'air et l'essence. Deux, il les serre. Trois, une étincelle les enflamme et les gaz le poussent. Quatre, il chasse la fumée. Une tige coudée change ce va-et-vient en rotation.",
"i": "Un moteur à essence transforme de petites combustions enfermées en rotation.",
"v": "La plus grande part de l'énergie de l'essence part en chaleur, pas en mouvement. Voilà pourquoi une voiture a un radiateur. Un moteur électrique, lui, en perd bien moins, car il ne brûle rien.",
"q": "Que se passe-t-il au troisième temps ?",
"r": "L'étincelle enflamme le mélange, et les gaz poussent le piston."
},
{
"t": "Freiner, c'est chauffer",
"h": "Frotte tes mains très fort : elles chauffent. Un frein fait exactement cela. Sur les charrettes, on pressait un bloc de bois contre la roue. Avec l'automobile, il faut arrêter bien plus d'énergie. En 1888, Bertha Benz fait un long voyage en voiture, environ 100 kilomètres. Ses freins s'usent, et un cordonnier les recouvre de cuir. En 1902, Frederick Lanchester brevette un frein à disque. Aujourd'hui, quand tu appuies sur la pédale, un liquide transmet ta pression. Des plaquettes pincent un disque qui tourne avec la roue. Le mouvement devient chaleur, et l'air l'emporte.",
"i": "Un frein ne fait pas disparaître la vitesse : il la change en chaleur.",
"v": "À vitesse doublée, la distance de freinage est environ quatre fois plus longue. Et tu roules encore pendant ta réaction : à 50 km/h, une seconde d'attention perdue fait déjà 14 mètres.",
"q": "Que devient le mouvement de la voiture quand on freine ?",
"r": "De la chaleur."
},
{
"t": "L'aile pousse l'air vers le bas",
"h": "Passe la main par la vitre d'une voiture, un peu inclinée. Elle monte toute seule. Beaucoup ont rêvé de voler, et plusieurs pays revendiquent des pionniers. Les frères Wright, fabricants de vélos, cherchent surtout à garder l'équilibre. Ils testent leurs ailes dans une soufflerie, une caisse où passe du vent. Le 17 décembre 1903, leur avion vole 12 secondes, sur 36 mètres. Les moteurs poussent l'avion en avant. L'aile dévie alors l'air vers le bas, et l'air la pousse vers le haut. La pression est aussi plus faible dessus que dessous. Ce sont deux façons de décrire la même chose.",
"i": "Un avion tient en l'air parce que ses ailes renvoient sans cesse de l'air vers le bas.",
"v": "On lit souvent que l'air du dessus doit rejoindre à temps celui du dessous. C'est faux, la NASA l'explique : il arrive même avant. Et ce premier vol était plus court qu'un gros avion de ligne actuel.",
"q": "Dans quelle direction l'aile dévie-t-elle l'air ?",
"r": "Vers le bas."
},
{
"t": "La barre fondue et le micro-ondes",
"h": "Ada range un goûter dans sa poche et le retrouve fondu. En 1945, l'ingénieur américain Percy Spencer vit cela près d'un radar. Le détail du goûter change selon les récits. Il teste d'autres aliments, et son entreprise dépose un brevet. Le premier four pèse environ 340 kilos. À l'intérieur, un tube envoie des ondes, cousines de celles de la radio. Elles changent de sens des milliards de fois par seconde. Les molécules d'eau ont un côté positif et un côté négatif. Elles pivotent sans cesse pour suivre, et bousculent leurs voisines. Cette agitation, c'est de la chaleur.",
"i": "Le micro-ondes agite directement les molécules des aliments, au lieu de chauffer l'air autour.",
"v": "Il ne cuit pas « de l'intérieur » : les ondes pénètrent de quelques centimètres, puis la chaleur se propage. Remue ton plat et laisse-le reposer. Autre idée fausse : ses ondes ne sont pas réglées sur une fréquence spéciale de l'eau.",
"q": "Que font les molécules d'eau dans un micro-ondes ?",
"r": "Elles pivotent sans cesse et bousculent leurs voisines, ce qui chauffe l'aliment."
}
]
},
{
"t": "Les ordinateurs",
"d": "Du métier à tisser jusqu'à Internet.",
"l": [
{
"t": "Des fleurs de soie aux calculs",
"h": "Ada regarde un métier à tisser. Pour chaque motif, il faut lever les bons fils, des milliers de fois. À Lyon, vers 1804, Joseph-Marie Jacquard améliore des idées de Bouchon, Falcon et Vaucanson. Des cartes percées commandent les fils. Un trou, le fil se lève. Pas de trou, il reste en bas. Changer de fleur, c'est changer de cartes, pas de machine. L'Anglais Charles Babbage reprend l'idée dans les années 1830. Il veut éviter les erreurs des calculs faits à la main. Sa grande machine lirait ses ordres sur des cartes. Il ne l'a jamais terminée.",
"i": "Une machine devient souple quand ses ordres sont séparés de son mécanisme.",
"v": "Babbage admirait un portrait de Jacquard tissé en soie, avec environ 24 000 cartes. En 1991, un musée de Londres a construit une autre de ses machines, d'après ses plans. Elle calcule juste.",
"q": "Que fallait-il changer pour tisser une autre fleur ?",
"r": "Les cartes percées, pas la machine."
},
{
"t": "Compter avec deux doigts",
"h": "Pour prévenir Tom, Léa allume ou éteint sa lampe. Une lampe donne deux messages. Deux lampes en donnent quatre, trois lampes huit. C'est le binaire : tout écrire avec 0 et 1. Leibniz le présente à l'Europe en 1703. Mais sur l'île de Mangareva, en Polynésie, on comptait déjà en partie par doublements, des siècles avant. Pourquoi l'ordinateur l'adore-t-il ? Allumé ou éteint, c'est facile à distinguer, même avec un signal abîmé. En 1937, Claude Shannon montre que des interrupteurs peuvent raisonner en « vrai » et « faux ». Lettres, sons et images deviennent des suites de 0 et de 1.",
"i": "Avec assez de lampes allumées ou éteintes, on peut écrire n'importe quel message.",
"v": "Sur une main, chaque doigt levé ou baissé fait une lampe. Tu peux donc compter de 0 à 31, et pas seulement jusqu'à 5. Avec tes dix doigts, tu irais jusqu'à 1 023.",
"q": "Combien de messages différents peut-on faire avec trois lampes ?",
"r": "Huit."
},
{
"t": "Le robinet sans pièce mobile",
"h": "Au moulin de Tom, une petite vanne commande une grosse rivière. Dans les premiers ordinateurs, ce rôle revenait à des tubes de verre. Ils étaient gros, chauds et tombaient en panne. Le téléphone américain cherchait mieux pour ses appels lointains. Fin 1947, dans ses laboratoires Bell, Bardeen, Brattain et Shockley ouvrent la voie du transistor. C'est un robinet à électricité, sans rien qui bouge. Un petit signal électrique laisse passer le courant, ou le bloque. Ouvert vaut 1, fermé vaut 0. En reliant plusieurs robinets, on obtient des règles, comme « ouvre si les deux sont d'accord ».",
"i": "Un transistor est un interrupteur minuscule, commandé par l'électricité elle-même.",
"v": "C'est sans doute l'objet le plus fabriqué de l'histoire. En 2018, un spécialiste estimait le total à 13 000 milliards de milliards. Une puce de téléphone récente en contient des milliards, gravés ensemble sur une plaque plus petite qu'un timbre.",
"q": "Que fait un transistor ?",
"r": "Il laisse passer le courant ou le bloque, sur ordre d'un petit signal."
},
{
"t": "La cuisinière et son plan de travail",
"h": "Léa suit une recette. Elle lit une ligne, prend un ingrédient, agit, puis passe à la suite. Le processeur fait cela, des milliards de fois par seconde. En 1969, un fabricant japonais de calculatrices commande des puces à Intel. L'équipe préfère créer une puce générale, qui obéit à un programme. Le 4004 sort en 1971, avec environ 2 300 transistors. Mais Léa ne court pas à la réserve pour chaque pincée. La mémoire vive est son plan de travail : rapide, petit, vidé quand on coupe le courant. Le stockage est la réserve : grand, plus lent, mais durable.",
"i": "Le processeur exécute, la mémoire vive garde sous la main, le stockage conserve.",
"v": "Ton ordinateur rame avec trente onglets ouverts ? Le plan de travail est plein, et il range sans cesse dans la réserve. Fermer des onglets aide plus que supprimer des photos.",
"q": "Que devient le contenu de la mémoire vive quand on coupe le courant ?",
"r": "Il s'efface."
},
{
"t": "La recette que la machine prend au mot",
"h": "Malik demande à un élève de faire une tartine. « Mets le beurre sur le pain. » L'élève pose la plaquette entière dessus. L'ordinateur est pareil : il fait ce que tu écris, pas ce que tu penses. En 1945, six femmes programment l'ENIAC, un géant américain, avec des câbles et des interrupteurs. C'est lent, et l'erreur est facile. En 1952, Grace Hopper fait assembler des morceaux de programme par la machine elle-même. Depuis, on écrit dans un langage proche des mots. Un traducteur le change en 0 et en 1. Trois briques suffisent : faire dans l'ordre, choisir, répéter.",
"i": "Programmer, c'est écrire des ordres si clairs qu'on ne peut pas les comprendre de travers.",
"v": "En 1947, l'équipe de Hopper a collé dans son cahier un papillon de nuit trouvé dans la machine. « Premier vrai cas de bestiole », dit la note. C'était une blague : le mot « bug », bestiole, désignait déjà une panne.",
"q": "Quelles sont les trois briques d'un programme ?",
"r": "Faire dans l'ordre, choisir et répéter."
},
{
"t": "L'arbitre qui a aidé à se poser sur la Lune",
"h": "Le four du village est unique, et tout le monde veut cuire en même temps. Il faut quelqu'un pour distribuer les tours. Dans les années 1950, un ordinateur traitait un seul travail à la fois. Il coûtait une fortune et attendait souvent. On a donc écrit un programme chef : le système d'exploitation. Il partage le processeur, la mémoire et les fichiers. Il saute d'une tâche à l'autre si vite que tout semble simultané. Windows, Android, iOS et Linux font ce travail. Il empêche aussi une application de fouiller librement chez sa voisine.",
"i": "Le système d'exploitation est l'arbitre qui partage une seule machine entre tous les programmes.",
"v": "En juillet 1969, l'ordinateur d'Apollo 11 déborde en pleine descente vers la Lune. Son programme chef abandonne les tâches secondaires et garde le pilotage. L'alarme sonne plusieurs fois, mais l'équipage se pose.",
"q": "Que fait le système d'exploitation avec les programmes ?",
"r": "Il partage entre eux le processeur, la mémoire et les fichiers."
},
{
"t": "La lettre découpée en cartes postales",
"h": "Nora veut envoyer un long livre à un ami. Elle le découpe en cartes numérotées. Chacune prend la route libre, et l'ami les remet dans l'ordre. Internet marche ainsi, avec des paquets. Le 29 octobre 1969, en Californie, le réseau Arpanet tente son premier message, « login ». Seules les lettres « lo » passent avant la panne. Pourquoi ce réseau ? Surtout pour partager des ordinateurs rares, pas pour survivre à une bombe, comme on le répète. Les idées viennent de plusieurs pays, dont la France, avec Louis Pouzin. Depuis 1983, une langue commune, TCP/IP, relie les réseaux entre eux.",
"i": "Internet est un réseau de réseaux qui se passent des petits paquets numérotés.",
"v": "Ton message vers l'Amérique passe rarement par l'espace. Selon l'agence des télécoms de l'ONU, environ 99 % des échanges internationaux de données passent par des câbles sous la mer.",
"q": "Pourquoi les cartes de Nora sont-elles numérotées ?",
"r": "Pour que l'ami les remette dans le bon ordre."
},
{
"t": "La toile n'est pas les routes",
"h": "Au village, les routes existent, mais chaque maison range ses papiers à sa façon. C'est le problème du CERN, un grand laboratoire près de Genève. Des milliers de chercheurs y perdent leurs documents. En mars 1989, Tim Berners-Lee propose de les relier. Son chef note : « Vague, mais passionnant ». Le Web tient en trois idées. Chaque page a une adresse. Un langage, le HTML, décrit son contenu. Un lien mène d'un clic à une autre page, n'importe où. Internet, ce sont les routes. Le Web, ce sont des pages qui y circulent, à côté du courriel et des jeux.",
"i": "Internet transporte ; le Web est seulement l'un des services transportés.",
"v": "Le 30 avril 1993, le CERN a mis les logiciels du Web dans le domaine public. Chacun a pu créer son site sans payer de droits. Cette décision a beaucoup aidé le Web à se répandre.",
"q": "Quelle est la différence entre Internet et le Web ?",
"r": "Internet, ce sont les routes ; le Web, ce sont les pages qui y circulent."
},
{
"t": "Le bibliothécaire qui lit d'avance",
"h": "Malik connaît le livre qu'il te faut, car il a déjà tout lu. Un moteur de recherche fait pareil. Au milieu des années 1990, le Web gonfle, et les listes faites à la main ne suivent plus. En 1996, à Stanford, Larry Page et Sergey Brin reprennent une habitude des savants. Un texte souvent cité mérite l'attention. Un lien devient donc une sorte de vote, plus fort s'il vient d'une page réputée. Des robots visitent les pages, puis remplissent un index géant. Ta question fouille cet index, pas le Web entier. Des centaines d'indices classent ensuite les réponses.",
"i": "Un moteur de recherche ne parcourt pas le Web pour toi : il consulte un index préparé avant.",
"v": "Selon Google, environ 15 % des recherches de chaque jour n'ont jamais été vues avant. Pense aussi à vérifier les premiers résultats : ceux marqués « sponsorisé » ont payé leur place. Être premier ne veut pas dire être vrai.",
"q": "Que représente un lien vers une page dans l'idée de Page et Brin ?",
"r": "Une sorte de vote pour cette page."
},
{
"t": "Le cadenas que tout le monde peut fermer",
"h": "Sam veut recevoir des secrets sans donner sa clé. Il distribue des cadenas ouverts. Chacun peut en fermer un, lui seul peut l'ouvrir. Cette idée semblait folle, car un code exigeait toujours une clé partagée d'avance. En 1973, l'Anglais Clifford Cocks trouve une solution, mais les services secrets la gardent jusqu'en 1997. Entre-temps, des Américains la redécouvrent et la publient. Le cadenas est un calcul facile dans un sens, presque impossible à remonter. Exemple : multiplier deux nombres immenses est facile, les retrouver est très long. Ton navigateur s'en sert pour convenir d'un secret avec un site.",
"i": "On peut échanger un secret avec un inconnu grâce à un calcul facile à faire et très dur à défaire.",
"v": "Dès 1962, un étudiant du MIT a simplement imprimé la liste des mots de passe. Choisis donc des mots de passe longs, un par site, avec un gestionnaire. Active la double vérification pour ta messagerie.",
"q": "Pourquoi Sam peut-il distribuer ses cadenas sans danger ?",
"r": "Tout le monde peut les fermer, mais lui seul a la clé."
}
]
},
{
"t": "Les jeux vidéo",
"d": "Leur naissance, leur fabrication, ce qu'ils nous font.",
"l": [
{
"t": "Le rat qui jouait à cache-cache",
"h": "Malik déterre au village un vieux plateau à vingt cases. Le jeu royal d'Ur, en Irak, a environ 4 500 ans. Une tablette d'argile en décrit même des règles. Mais jouer est plus vieux que nous : les chiots et les corbeaux jouent aussi. Pourquoi ? Une idée sérieuse dit que le jeu entraîne sans danger. On rate, on rit, on recommence. Ce n'est pas une certitude complète. Un bon jeu tient souvent en trois choses : un but, des règles et une réponse immédiate à chaque geste. Trop facile, on s'ennuie. Trop dur, on abandonne.",
"i": "Jouer, c'est essayer des choses dans un monde où l'erreur coûte peu.",
"v": "En 2019, des chercheurs de Berlin ont appris le cache-cache à six rats. La récompense était des chatouilles, pas de la nourriture. Certains filaient se recacher avant d'être récompensés. D'autres scientifiques doutent que ce soit vraiment du jeu.",
"q": "Quelles sont les trois choses qu'on trouve souvent dans un bon jeu ?",
"r": "Un but, des règles et une réponse immédiate à chaque geste."
},
{
"t": "Un tennis au laboratoire",
"h": "Imagine une journée portes ouvertes où les visiteurs s'ennuient devant des machines. En 1958, le physicien américain William Higinbotham veut les amuser. Il affiche un petit tennis sur l'écran rond d'un appareil de mesure. Les gens font la queue. Était-ce le premier jeu vidéo ? Personne n'est d'accord. Un morpion géant à ampoules amusait déjà Toronto en 1950. Un autre morpion s'affichait sur un écran à Cambridge en 1952. Le principe est toujours le même. Tu agis sur un bouton, la machine calcule, puis elle montre le résultat. Et ça recommence aussitôt.",
"i": "Le jeu vidéo n'a pas un seul inventeur : il est né plusieurs fois, dans des laboratoires.",
"v": "Higinbotham avait travaillé sur l'électronique de la première bombe atomique. Il a ensuite milité contre la prolifération de ces armes. Son tennis n'a jamais été vendu, et il n'a pas déposé de brevet dessus.",
"q": "Pourquoi Higinbotham a-t-il fabriqué son jeu de tennis ?",
"r": "Pour amuser les visiteurs de son laboratoire."
},
{
"t": "La borne qui avalait trop de pièces",
"h": "Sam pose une machine à pièces dans le café du village. En 1971, une première borne vendue en série, Computer Space, n'a qu'un succès modeste. On la juge trop compliquée. En 1972, la jeune société Atari installe Pong dans un bar de Californie. Une balle, deux raquettes, une consigne qui tient en une ligne. Bientôt, la machine tombe en panne : son bac à pièces déborde. L'histoire vient de son créateur, et ses détails varient. Pourquoi ça marche ? La règle se comprend en dix secondes. La partie est courte, et perdre donne envie de remettre une pièce.",
"i": "Un jeu à pièces doit être facile à comprendre et difficile à quitter.",
"v": "Une borne gagne de l'argent quand les parties se terminent vite. Beaucoup de vieux jeux sont donc très durs exprès. Quand un vieux jeu te semble injuste, pense à la fente à pièces.",
"q": "Pourquoi Pong a-t-il mieux marché que Computer Space ?",
"r": "Sa règle se comprenait tout de suite."
},
{
"t": "Le krach de 1983 et le robot de secours",
"h": "Au marché, des dizaines de stands vendent soudain des gâteaux mal cuits. Les clients, déçus, n'achètent plus rien. C'est arrivé aux jeux vidéo américains en 1983. Trop de consoles, trop de jeux bâclés, des prix cassés. Les ventes passent d'environ 3 milliards de dollars à 100 millions en deux ans. Au Japon, le secteur continue de grandir. En 1985, Nintendo teste sa console à New York. Les magasins se méfient, alors elle est présentée comme un jouet, avec un petit robot. Une puce bloque aussi les cartouches non autorisées. Nintendo contrôle ainsi qui entre au marché.",
"i": "Quand on ne peut plus trier le bon du mauvais, on perd confiance dans tout le rayon.",
"v": "Atari a vraiment enterré des cartouches invendues dans une décharge du Nouveau-Mexique. Des fouilles en ont retrouvé en 2014. Il y en aurait environ 700 000, pas des millions comme le disait la rumeur.",
"q": "Pourquoi Nintendo a-t-il ajouté un petit robot à sa console ?",
"r": "Pour la présenter comme un jouet à des magasins méfiants."
},
{
"t": "Le monstre né d'un cochon raté",
"h": "Léa invente une brioche : un essai, on goûte, on corrige. Un jeu naît pareil. Au début, une seule personne pouvait tout faire. Les machines ont progressé, les joueurs ont demandé plus, et les équipes ont grossi. Les plus gros jeux occupent des centaines de personnes pendant des années. Tout part d'une maquette moche, mais jouable. Est-ce amusant ? Sinon, on jette. Ensuite viennent les règles, les dessins, le code et les sons. Puis des testeurs cherchent les défauts. Parfois, un défaut est gardé. Le célèbre monstre vert de Minecraft est un cochon dont les mesures ont été inversées.",
"i": "Un jeu ne se dessine pas d'un coup : il se goûte, se corrige et se recommence.",
"v": "Essaie avec du papier et un dé. Invente un jeu en dix minutes, puis fais jouer un proche sans rien lui expliquer. Observe où il se trompe. C'est le vrai travail des créateurs.",
"q": "D'où vient le monstre vert de Minecraft ?",
"r": "D'un cochon raté, dont les mesures avaient été inversées."
},
{
"t": "Le petit cahier qui bouge",
"h": "Dessine un bonhomme sur chaque page d'un carnet, puis fais défiler. Il marche. Un jeu fait pareil, mais dessine les pages pendant que tu joues. Au début, la place manquait terriblement. Dans Super Mario Bros., en 1985, les buissons réutilisent un morceau des nuages, en vert. Puis on a séparé les outils et l'histoire. Ces outils communs s'appellent un moteur de jeu. Le mot s'est répandu autour de Doom, en 1993. Le moteur lit tes touches, applique les règles, puis dessine. En trois dimensions, tout est fait de petits triangles. Le tour recommence souvent 60 fois par seconde.",
"i": "Un jeu est une boucle très rapide : lire ton geste, calculer, dessiner.",
"v": "Quand un jeu saccade, la machine n'a pas fini son dessin à temps. Baisser la qualité des ombres ou la finesse de l'image lui donne moins de travail. Le mouvement redevient alors plus fluide.",
"q": "Quelles sont les trois étapes de la boucle d'un jeu ?",
"r": "Lire le geste du joueur, calculer, puis dessiner."
},
{
"t": "Quatre notes qui font battre le cœur",
"h": "Tape doucement sur une table, puis de plus en plus vite. La pièce devient tendue. En 1978, le jeu japonais Space Invaders répète seulement quatre notes graves. Moins il reste d'ennemis, plus tout s'accélère, image et musique. Pourquoi ? La machine peinait à déplacer 55 envahisseurs. Chaque ennemi éliminé la soulageait, et les autres avançaient plus vite. Son créateur, Tomohiro Nishikado, a gardé cet effet. Le son sert à prévenir, à récompenser et à émouvoir. Aujourd'hui, la musique est souvent coupée en couches. Le jeu en ajoute quand le danger approche, puis les retire.",
"i": "Dans un jeu, le son n'est pas un décor : il te dit quoi ressentir et quoi faire.",
"v": "Joue cinq minutes sans le son, puis remets-le. Tu remarqueras tout ce que tu entendais sans y penser : un danger dans ton dos, un coup réussi, une porte ouverte. Le même essai marche avec un film.",
"q": "Pourquoi les ennemis de Space Invaders accélèrent-ils ?",
"r": "La machine a moins d'ennemis à déplacer, donc elle va plus vite."
},
{
"t": "La peste dans le royaume en ligne",
"h": "Imagine un village où chaque habitant est joué depuis une maison différente. Dès les années 1970, des étudiants américains jouent à plusieurs sur un réseau. Vers 1978, à l'université d'Essex, naît MUD, un monde fait seulement de texte. Pourquoi ça prend ? Un humain surprend toujours plus qu'une machine. Aujourd'hui, un ordinateur central, le serveur, joue l'arbitre. Ton appareil lui envoie tes gestes. Il décide, puis prévient tout le monde. Le trajet prend du temps : c'est le retard qui fait rater un tir. L'arbitre central complique aussi la triche.",
"i": "Dans un jeu en ligne, ton écran montre une copie : la vraie partie est chez l'arbitre.",
"v": "En 2005, une maladie prévue pour un seul combat s'est échappée dans World of Warcraft. Certains joueurs ont fui, d'autres soignaient ou contaminaient exprès. Des chercheurs en épidémies ont étudié l'affaire et l'ont publiée dans une revue médicale.",
"q": "À quoi sert le serveur dans un jeu en ligne ?",
"r": "C'est l'arbitre : il décide de ce qui se passe et prévient tous les joueurs."
},
{
"t": "Le jeu gratuit qui te coûte cher",
"h": "À la fête du village, un stand est gratuit. Mais à l'intérieur, une pochette surprise coûte un jeton. Les jeux ont suivi ce chemin. D'abord une pièce par partie, puis une boîte achetée une fois. Avec Internet, on a pu vendre de petits objets sans fin. Beaucoup de jeux sont gratuits, et une minorité de joueurs paie pour les autres. Les crochets sont connus. Une récompense au hasard donne envie de réessayer. Un cadeau quotidien punit l'absence. Une monnaie imaginaire cache le vrai prix. Une offre limitée presse ta décision.",
"i": "Si le jeu est gratuit, cherche ce qu'il essaie de te vendre, et à quel moment.",
"v": "En 2018, la Belgique a classé des pochettes surprises payantes parmi les jeux d'argent. Une étude de 2022 en trouvait encore dans 82 des 100 jeux iPhone les plus rentables là-bas. Ton geste utile : bloquer les achats par mot de passe.",
"q": "Pourquoi une monnaie imaginaire pousse-t-elle à dépenser ?",
"r": "Elle cache le vrai prix en argent."
},
{
"t": "Les jeux rendent-ils violent ou heureux ?",
"h": "Chaque génération a peur d'un nouveau loisir. Au village, Nora voudrait une réponse simple. La science n'en a pas. En 2020, les psychologues américains de l'APA jugent les preuves insuffisantes pour relier jeux violents et violence réelle. Ils signalent un petit lien avec des gestes agressifs, comme crier ou pousser. En 2022, une étude sur 39 000 joueurs trouve très peu d'effet du temps de jeu sur le bien-être. Pourquoi est-ce si dur à savoir ? Être triste peut pousser à jouer, et non l'inverse. Le total d'heures compte donc moins que la raison de jouer.",
"i": "La bonne question n'est pas seulement « combien d'heures ? », mais « qu'est-ce que ça remplace ? ».",
"v": "Depuis 2022, la classification de l'OMS inclut un « trouble du jeu vidéo » : perte de contrôle et vie abîmée, en général pendant un an. Elle dit que peu de joueurs sont touchés. Si tu t'inquiètes, parles-en à un professionnel de santé.",
"q": "Pourquoi est-il difficile de savoir si jouer rend triste ?",
"r": "Parce qu'être triste peut aussi pousser à jouer."
}
]
},
{
"t": "L'espace",
"d": "Regarder le ciel, puis y aller.",
"l": [
{
"t": "Le ciel, premier calendrier du monde",
"h": "Tom n'a ni montre ni téléphone. Pourtant, il doit savoir quand semer. Il remarque un petit groupe d'étoiles qui disparaît au printemps, puis revient. Le ciel devient son agenda. Des peuples très anciens ont fait pareil, pour les récoltes, les fêtes et les présages. Le principe est simple : regarder, noter, puis repérer ce qui se répète. En Mésopotamie, des savants suivent la Lune pendant des siècles sur des tablettes d'argile. Ils découvrent que les éclipses reviennent selon un rythme d'environ dix-huit ans. Ils peuvent donc annoncer les périodes à risque, sans avoir besoin d'en connaître la cause.",
"i": "Noter patiemment ce qui se répète permet de prévoir, même avant de tout expliquer.",
"v": "Le disque de Nebra, trouvé en Allemagne, montre la Lune et des étoiles en or sur du bronze. La plupart des spécialistes lui donnent environ 3 600 ans. Quelques-uns le croient plus récent. C'est l'une des plus vieilles images connues du ciel.",
"q": "Comment les savants de Mésopotamie prévoyaient-ils les éclipses ?",
"r": "En notant la Lune très longtemps, ils avaient repéré un rythme d'environ dix-huit ans."
},
{
"t": "Mesurer la Terre avec une ombre",
"h": "Ada plante deux bâtons identiques dans deux villages éloignés. À midi, l'un n'a pas d'ombre, l'autre en a une. Si le sol était plat et le Soleil très loin, les ombres seraient pareilles. Donc le sol est courbé. Il y a environ 2 250 ans, le savant grec Ératosthène utilise cette idée en Égypte. L'ombre d'Alexandrie montre un angle d'un cinquantième de cercle avec la ville de Syène, au sud. Il multiplie donc la distance entre les deux villes par cinquante. Le résultat semble proche du vrai, environ 40 000 kilomètres. Mais la longueur exacte de son unité se discute.",
"i": "Avec une ombre, une distance et un raisonnement, on peut mesurer une planète sans en faire le tour.",
"v": "En 1492, Christophe Colomb sait la Terre ronde, comme les savants qui doutent de son projet. Mais il la croit beaucoup trop petite. Sur la distance jusqu'à l'Asie, ses adversaires avaient raison. L'Amérique se trouvait sur sa route, et il ne le savait pas.",
"q": "Pourquoi les deux ombres sont-elles différentes ?",
"r": "Parce que le sol de la Terre est courbé entre les deux villes."
},
{
"t": "La Terre perd sa place au centre",
"h": "Assis dans une charrette, Malik voit les arbres reculer. En réalité, c'est lui qui avance. Pendant des siècles, presque tous ont cru que le Soleil tournait autour de nous, car on ne sent aucun mouvement. Un Grec, Aristarque, avait proposé l'inverse, sans convaincre. En 1543, Nicolas Copernic reprend l'idée. Elle explique un vrai casse-tête : parfois, Mars semble reculer dans le ciel. C'est que la Terre, plus rapide, la double, comme une charrette en dépasse une autre. Copernic garde pourtant des cercles, et ses calculs restent imparfaits. Vers 1609, Johannes Kepler les remplace par des ellipses, des cercles un peu aplatis. Tout colle alors bien mieux.",
"i": "Une idée juste peut naître imparfaite et avoir besoin d'autres mains pour être complétée.",
"v": "Les opposants avaient aussi un argument sérieux. Si la Terre bouge, les étoiles proches devraient sembler se décaler un peu. Personne ne le voyait. Ce décalage existe, mais il est minuscule. Il n'a été mesuré clairement qu'en 1838, presque trois siècles après Copernic.",
"q": "Pourquoi Mars semble-t-elle parfois reculer ?",
"r": "Parce que la Terre, plus rapide, la dépasse."
},
{
"t": "Huit planètes nées d'un nuage",
"h": "Léa fait tourner une boule de pâte sur son doigt. En tournant, la pâte s'aplatit en galette. Il y a environ 4,6 milliards d'années, un nuage de gaz et de poussière s'effondre sous son propre poids. Il tourne et s'aplatit aussi. Presque tout tombe au centre et devient le Soleil. Dans la galette, les grains se collent, deviennent cailloux, puis planètes. Près du Soleil, il fait trop chaud pour la glace. Il y naît surtout de petits mondes rocheux, comme la Terre. Plus loin naissent des géantes, comme Jupiter. On compte huit planètes. Pluton, trop entourée de voisins comparables, a changé de catégorie en 2006.",
"i": "Le Soleil et ses planètes sont nés ensemble, du même nuage qui tournait.",
"v": "Imagine un Soleil large d'un mètre. La Terre serait un petit pois, à un peu plus de cent mètres. Neptune se trouverait à plus de trois kilomètres. Les dessins d'école trichent toujours : sinon, il n'y aurait presque que du vide sur la page.",
"q": "Pourquoi trouve-t-on surtout des mondes rocheux près du Soleil ?",
"r": "Il y faisait trop chaud pour que la glace participe à leur formation."
},
{
"t": "Pourquoi les étoiles brillent",
"h": "Le four de Léa brûle du bois, puis s'éteint. Le Soleil, lui, brille depuis des milliards d'années. En 1925, la jeune astronome Cecilia Payne analyse la lumière des étoiles. Elle trouve surtout de l'hydrogène, le plus léger des gaz. Un grand spécialiste juge cela impossible. Elle écrit donc que son résultat n'est sans doute pas réel. Quatre ans plus tard, il reconnaît qu'elle avait raison. Au cœur d'une étoile, le poids écrase l'hydrogène à des millions de degrés. Ses noyaux fusionnent et forment de l'hélium. Cette fusion libère l'énergie qui nous éclaire.",
"i": "Une étoile brille parce qu'elle fusionne des noyaux légers, pas parce qu'elle brûle comme un feu.",
"v": "Le fer de ton sang et le calcium de tes os ont été fabriqués par des étoiles, bien avant la naissance du Soleil. Certaines ont explosé et dispersé leur contenu. L'hydrogène de ton corps, lui, date presque entièrement des débuts de l'Univers.",
"q": "Qu'a découvert Cecilia Payne dans la lumière des étoiles ?",
"r": "Que les étoiles sont faites surtout d'hydrogène."
},
{
"t": "La fusée avance en jetant",
"h": "Ada est debout sur un chariot bien huilé. Elle lance un sac vers l'arrière, et le chariot part vers l'avant. Une fusée fait pareil avec du gaz, jeté très vite et sans arrêt. Les premières volaient en Chine il y a environ huit siècles, avec de la poudre. Mais comment atteindre l'espace ? En 1903, le professeur russe Constantin Tsiolkovski publie les calculs. En 1926, l'Américain Robert Goddard fait voler la première fusée à carburant liquide, pendant quelques secondes. Un journal célèbre s'était moqué de lui : dans le vide, sur quoi pousser ? Sur rien. La fusée pousse sur le gaz qu'elle éjecte. Le journal s'est corrigé en 1969.",
"i": "Une fusée ne pousse pas sur l'air : elle avance parce qu'elle jette du gaz derrière elle.",
"v": "Le premier engin à toucher l'espace est une arme nazie, le V2, en 1944. Au moins 5 000 personnes meurent sous ses tirs. Sa fabrication par des prisonniers en tue encore plus, au moins 10 000. Son ingénieur, Wernher von Braun, conçoit ensuite la fusée lunaire américaine.",
"q": "Sur quoi pousse une fusée dans le vide ?",
"r": "Sur le gaz qu'elle éjecte vers l'arrière."
},
{
"t": "Un bip, puis un homme en orbite",
"h": "Un soir, tout le village écoute la radio. On entend « bip, bip ». Le 4 octobre 1957, l'Union soviétique a lancé Spoutnik, une boule de métal d'environ 84 kilos. C'est le premier satellite artificiel de la Terre. Il ne fait presque rien, mais il inquiète les Américains. La fusée vient d'un missile, et elle pourrait donc porter une bombe loin. La course à l'espace est aussi une démonstration de force. Le 12 avril 1961, Youri Gagarine devient le premier humain dans l'espace. Il fait un tour de Terre et revient en 108 minutes. L'orbite, c'est une balle lancée si vite qu'elle tombe sans jamais toucher le sol.",
"i": "La conquête de l'espace est née d'un rêve ancien et d'une rivalité militaire.",
"v": "Gagarine n'a pas atterri dans sa capsule. Il s'est éjecté à environ sept kilomètres d'altitude et a fini en parachute, comme prévu. Les autorités soviétiques l'ont caché pendant des années. Elles craignaient que son record ne soit pas reconnu par les règles de l'époque.",
"q": "Pourquoi le petit bip de Spoutnik inquiétait-il les Américains ?",
"r": "Sa fusée venait d'un missile, capable de porter une bombe très loin."
},
{
"t": "Apollo 11 : laisser le gros bateau au large",
"h": "Pour visiter une île, un capitaine n'échoue pas son gros navire. Il le laisse au large et prend une barque. C'est l'astuce d'Apollo 11. En 1961, le président Kennedy promet la Lune avant la fin de la décennie, pour dépasser l'Union soviétique. Environ 400 000 personnes y travaillent. Le 20 juillet 1969, Michael Collins reste en orbite dans le navire. Neil Armstrong et Buzz Aldrin descendent dans la barque. L'ordinateur de bord, débordé, lance des alarmes. Il garde pourtant les tâches vitales. Armstrong évite un terrain couvert de rochers et se pose avec très peu de carburant. En France, c'est déjà la nuit du 21 quand il marche.",
"i": "Pour aller très loin, on emporte peu et on laisse le lourd en chemin.",
"v": "Des miroirs posés sur la Lune renvoient encore les lasers des savants. Ils montrent qu'elle s'éloigne d'environ 3,8 centimètres par an. Douze hommes y ont marché, tous entre 1969 et 1972. En avril 2026, quatre astronautes en ont fait le tour, sans se poser.",
"q": "Pourquoi Collins est-il resté en orbite ?",
"r": "Il gardait le vaisseau principal pendant que les deux autres se posaient avec un petit engin."
},
{
"t": "Vivre là-haut, porte fermée",
"h": "Imagine une maison du village fermée pendant six mois. Il faut y garder l'air, l'eau et la bonne humeur. En 1971, l'Union soviétique lance la première station, Saliout 1. Le but : apprendre à durer là-haut. Ses premiers occupants meurent au retour, à cause d'une fuite d'air dans leur capsule. La Station spatiale internationale, construite avec plusieurs pays, est habitée sans interruption depuis novembre 2000. Elle fait le tour de la Terre en 90 minutes environ. On y voit donc seize levers de Soleil par jour. L'eau est recyclée, urine comprise. Sans effort, muscles et os s'affaiblissent. Il faut donc environ deux heures de sport par jour.",
"i": "Dans l'espace, il faut fabriquer tout ce que la Terre nous donne sans rien demander.",
"v": "La NASA prévoit de faire tomber la station dans une zone vide du Pacifique. C'était prévu vers 2030, mais le Congrès américain a voté fin 2026 pour attendre 2032. Pour la voir, cherche après le coucher du Soleil un point brillant qui avance sans clignoter.",
"q": "Pourquoi les astronautes font-ils autant de sport ?",
"r": "Parce que leurs muscles et leurs os s'affaiblissent quand ils flottent."
},
{
"t": "D'autres mondes, et peut-être quelqu'un",
"h": "Une mouche passe devant la lampe de la mairie. Nora ne voit pas la mouche, mais la lumière baisse un peu. Les astronomes repèrent ainsi des planètes qui passent devant leur étoile. Les premières connues, en 1992, tournent autour d'une étoile morte. En 1995, les Suisses Michel Mayor et Didier Queloz en trouvent une autour d'une étoile comme le Soleil. Ils travaillent en Haute-Provence. Une étoile trop brillante cache ses planètes, alors ils ont mesuré son léger balancement. Fin 2025, on dépassait 6 000 planètes confirmées. On les cherche pour savoir si la vie est rare. À ce jour, aucune vie n'est prouvée ailleurs.",
"i": "On sait maintenant que les planètes sont partout, mais on ne connaît qu'une seule planète vivante.",
"v": "En 2025, des chercheurs ont décrit une roche de Mars aux taches étonnantes. Sur Terre, des microbes en fabriquent parfois de semblables. Une chimie sans vie reste possible. Devant un titre qui annonce des extraterrestres, cherche donc les mots « possible » et « confirmé ».",
"q": "Comment repère-t-on une planète qui passe devant son étoile ?",
"r": "La lumière de l'étoile baisse un tout petit peu."
}
]
},
{
"t": "Le temps",
"d": "Calendriers, horloges, et le temps dans ta tête.",
"l": [
{
"t": "Un jour, une année, et un reste gênant",
"h": "Sur la place, un enfant tourne sur lui-même tout en faisant le tour de la fontaine. La Terre fait pareil. Un tour sur elle-même donne le jour. Un tour du Soleil donne l'année. Les humains ont compté les deux bien avant de comprendre ces mouvements. Il le fallait pour prévoir le froid, les crues et les semailles. Mais les deux mouvements ne s'accordent pas. Quand l'enfant finit son tour de fontaine, il n'a pas fini son dernier tour sur lui-même. L'année dure environ 365 jours et presque un quart. Ce petit reste a compliqué la vie de tous les faiseurs de calendriers.",
"i": "Le jour et l'année sont deux mouvements différents, et l'un ne tombe pas juste dans l'autre.",
"v": "Les jours rallongent, très lentement, car les marées dues à la Lune freinent la Terre. Un chercheur a compté les fines lignes de croissance de coraux fossiles. Il y a près de 400 millions d'années, l'année comptait environ 400 jours.",
"q": "Pourquoi l'année ne compte-t-elle pas un nombre exact de jours ?",
"r": "Parce que la rotation de la Terre et son tour du Soleil sont deux mouvements qui ne s'accordent pas."
},
{
"t": "Dix jours effacés du calendrier",
"h": "Sam oublie chaque jour quelques centimes dans ses comptes. Au bout de cent ans, le trou est énorme. Les calendriers ont ce défaut. Les premiers suivaient souvent la Lune, mais douze lunes font une année trop courte. Jules César choisit le Soleil : 365 jours, plus un jour tous les quatre ans. C'est presque juste. Son année est trop longue d'environ onze minutes. Au XVIe siècle, l'erreur atteint dix jours et décale la date de Pâques. Le pape Grégoire XIII les supprime. À Rome, le lendemain du 4 octobre 1582 est le 15. Pour ne plus dériver, on retire trois années bissextiles tous les quatre siècles.",
"i": "Une petite erreur répétée devient énorme, donc un bon calendrier se corrige régulièrement.",
"v": "La France a sauté du 9 au 20 décembre 1582. La Russie a attendu 1918. Voilà pourquoi la révolution russe d'octobre 1917 est fêtée en novembre. Autre calendrier, autre logique : l'année musulmane suit la Lune, donc le ramadan avance d'environ onze jours par an.",
"q": "Pourquoi a-t-on supprimé dix jours en 1582 ?",
"r": "L'année de César était trop longue de onze minutes, et l'erreur avait fini par atteindre dix jours."
},
{
"t": "Pourquoi la semaine a sept jours",
"h": "Au village, le marché revient tous les sept jours. Pourtant, rien dans le ciel n'impose ce rythme. Son origine exacte se discute. La tradition juive repose depuis très longtemps sur six jours de travail et un jour de repos, le sabbat. En Mésopotamie, certains jours comptés de sept en sept étaient aussi particuliers. Plus tard, des astrologues associent les jours aux sept astres mobiles visibles à l'œil nu. Lundi vient de la Lune, mardi de Mars, mercredi de Mercure. Samedi vient du sabbat. En 321, l'empereur Constantin fait du dimanche un jour de repos. La semaine marche parce que tout le monde suit la même.",
"i": "La semaine n'est pas dans la nature : c'est un accord entre humains, très solide.",
"v": "En 1793, la France révolutionnaire essaie des semaines de dix jours. En 1929, l'Union soviétique passe à cinq, avec des jours de repos différents selon les travailleurs. Des proches ne se reposaient plus ensemble. Les deux essais ont échoué, et les sept jours sont revenus.",
"q": "D'où vient le mot « lundi » ?",
"r": "De la Lune."
},
{
"t": "Pourquoi soixante minutes",
"h": "Léa doit partager soixante biscuits. À deux, trois, quatre, cinq ou six, le compte tombe toujours juste. Avec cent biscuits, trois enfants se disputent déjà. Voilà sans doute une force du nombre soixante. En Mésopotamie, on comptait ainsi il y a environ 4 000 ans. La raison de ce choix reste incertaine. Les Égyptiens, eux, partageaient le jour en douze parts et la nuit en douze autres. Là aussi, on ignore pourquoi douze. Des savants grecs ont réuni les deux héritages : vingt-quatre heures, puis des soixantièmes. Longtemps, les minutes ne servent qu'aux astronomes. Au village, on ne voyait pas l'intérêt. Les horloges courantes n'en montraient pas.",
"i": "Ta montre mélange un partage égyptien, des calculs mésopotamiens et un travail grec.",
"v": "En 1793, la France adopte une journée de dix heures, chacune de cent minutes. Des horloges ont vraiment été fabriquées, et tu peux en voir dans des musées. Presque personne n'a suivi, et l'obligation a été abandonnée en 1795. Le mètre, lui, est resté.",
"q": "Quel est l'avantage du nombre soixante ?",
"r": "Il se partage facilement en deux, trois, quatre, cinq ou six parts égales."
},
{
"t": "De l'ombre au tic-tac",
"h": "Nora plante un bâton sur la place et suit son ombre. C'est un cadran solaire. Il a deux défauts : il dort la nuit, et ses heures anciennes s'allongent en été. Pour prier ou travailler à l'heure, moines et villes voulaient mieux. Des horloges à eau existaient déjà, dont une grande machine chinoise au XIe siècle. Vers 1300, des horloges à poids apparaissent en Europe. Un poids qui descend entraîne une roue. Une petite pièce bloque et libère la roue, dent après dent : c'est le tic-tac. En 1656, Christian Huygens ajoute un pendule, très régulier. L'erreur passe d'environ un quart d'heure à moins d'une minute par jour.",
"i": "Toute horloge a besoin d'une énergie, et surtout d'un battement régulier qui la compte.",
"v": "Pourquoi les aiguilles tournent-elles vers la droite ? L'explication la plus probable est l'ombre du cadran solaire. Dans l'hémisphère Nord, elle tourne dans ce sens. Les premières horloges publiques n'avaient souvent ni aiguille ni cadran. Elles faisaient seulement sonner une cloche.",
"q": "Qu'est-ce qui produit le tic-tac d'une horloge ?",
"r": "Une petite pièce qui bloque puis libère une roue, dent après dent."
},
{
"t": "L'horloger qui a trouvé où l'on est",
"h": "Un marin sait mesurer s'il est au nord ou au sud, grâce au Soleil et aux étoiles. Mais est-il à l'est ou à l'ouest ? Sans réponse, des navires se perdent. En 1714, le Parlement britannique promet jusqu'à 20 000 livres, une fortune, à qui trouvera. L'astuce est une montre restée à l'heure du port. La Terre tourne de quinze degrés par heure. S'il est midi pour toi et quinze heures au port, tu es à quarante-cinq degrés à l'ouest. Encore faut-il une montre insensible au roulis et au froid. John Harrison, fils de charpentier, y travaille des dizaines d'années. Sa montre H4 part vers la Jamaïque en 1761.",
"i": "Comparer l'heure d'ici et l'heure d'ailleurs permet de savoir où l'on se trouve.",
"v": "Après environ deux mois de mer, la montre n'avait qu'environ cinq secondes d'erreur, une fois son retard habituel corrigé. Le jury a parlé de chance. Harrison a touché une partie de l'argent en 1765, puis le reste en 1773, à 80 ans, grâce au roi.",
"q": "Pourquoi le marin garde-t-il l'heure du port ?",
"r": "Pour la comparer à l'heure locale et calculer s'il est à l'est ou à l'ouest."
},
{
"t": "Le train a mis tout le monde à la même heure",
"h": "Autrefois, midi était le moment où le Soleil culminait au-dessus de ta place. Chaque ville avait donc son heure. Entre Strasbourg et Brest, l'écart atteint presque cinquante minutes. À pied ou à cheval, cela ne gênait personne. Puis le train arrive. Avec deux heures différentes sur une même voie, les horaires deviennent un casse-tête, et l'accident menace. Les compagnies imposent alors une heure commune, d'abord en Grande-Bretagne dans les années 1840. La loi française choisit l'heure de Paris en 1891. En 1884, une conférence à Washington avait pris Greenwich, près de Londres, comme ligne de départ. Le monde s'est peu à peu découpé en fuseaux, des tranches d'environ une heure.",
"i": "L'heure de ta montre est une convention, adoptée pour que les trains et les gens se croisent sans erreur.",
"v": "En 1911, la France adopte l'heure de Greenwich sans l'avouer. La loi parle de l'heure de Paris « retardée de neuf minutes vingt et une secondes ». C'est exactement la même chose. Aujourd'hui, la Chine, large comme cinq fuseaux, garde une seule heure officielle.",
"q": "Pourquoi le train a-t-il obligé les villes à partager la même heure ?",
"r": "Des heures différentes sur une même ligne rendaient les horaires confus et dangereux."
},
{
"t": "La seconde qui bat dans un atome",
"h": "Les horloges du village ne disent jamais la même heure. Ada cherche un battement que rien ne dérègle. Longtemps, on a utilisé la Terre : une seconde était une petite part du jour. Mais la Terre tourne irrégulièrement. En 1955, une équipe britannique fait fonctionner une horloge fiable au césium, un métal. On envoie des ondes sur ses atomes. Ils ne réagissent bien que si l'onde bat au bon rythme, comme une balançoire qu'il faut pousser au bon moment. On règle l'onde, puis on compte ses battements. Depuis 1967, une seconde vaut 9 192 631 770 battements. Tous les atomes de césium sont identiques, donc la seconde est la même partout.",
"i": "La seconde ne dépend plus de la Terre qui tourne, mais d'atomes qui réagissent tous pareil.",
"v": "Depuis 1972, on a ajouté 27 secondes à l'heure mondiale pour rester d'accord avec la Terre. Ces ajouts gênaient l'informatique. En octobre 2026, les pays ont voté leur arrêt à partir de mai 2027. L'écart avec le Soleil grandira donc, mais très lentement.",
"q": "Pourquoi a-t-on cessé de définir la seconde avec la rotation de la Terre ?",
"r": "Parce que la Terre ne tourne pas de façon parfaitement régulière."
},
{
"t": "Le temps que ton cerveau fabrique",
"h": "Chez le dentiste, dix minutes durent une heure. Avec des amis, une heure file. En 1962, le Français Michel Siffre, 23 ans, veut comprendre. Il s'installe dans un gouffre glacé, sans montre ni lumière du jour. Quand son équipe le prévient que c'est fini, il se croit le 20 août. On est le 14 septembre. Son corps, lui, avait gardé un cycle proche de 24 heures et demie. Nous avons donc une horloge interne, dans le cerveau, que la lumière remet à l'heure. Mais la durée ressentie est autre chose. Elle dépend de l'attention et des souvenirs. Une journée vide semble longue sur le moment, puis courte dans la mémoire.",
"i": "Ton corps compte assez bien les jours, mais ton esprit juge mal les durées.",
"v": "En 2007, des volontaires ont chuté dans un filet. Leur chute leur a semblé plus longue, sans qu'ils voient mieux au ralenti. La mémoire expliquerait cet effet. Quant au temps qui accélère avec l'âge, l'effet mesuré est faible et concerne surtout les dix dernières années.",
"q": "De combien de temps Michel Siffre s'est-il trompé ?",
"r": "D'environ vingt-cinq jours : il se croyait le 20 août, on était le 14 septembre."
},
{
"t": "Le temps des pierres",
"h": "Dans le grenier de Malik, les journaux s'empilent. Le plus ancien est en bas. Les couches de roche se lisent souvent ainsi. À la fin du XVIIIe siècle, l'Écossais James Hutton observe des falaises. L'érosion use la roche si lentement qu'il faut un temps immense. Il ne voit, écrit-il, « aucune trace d'un commencement ». Mais combien d'années ? L'horloge se trouve dans la roche même. L'uranium se transforme en plomb à un rythme connu, comme un sablier. En 1956, l'Américain Clair Patterson compare des météorites et la Terre. Il obtient environ 4,55 milliards d'années. Il découvre aussi du plomb partout et combat l'essence au plomb.",
"i": "Les roches gardent l'ordre des événements, et leurs atomes donnent les dates.",
"v": "Ramène l'histoire de la Terre à une seule année. Les grands dinosaures disparaissent le 26 décembre. Notre espèce arrive le 31 décembre, vers 23 h 25. Les pyramides d'Égypte sont construites dans la dernière minute. Tout ce que racontent tes livres d'histoire tient dans ce petit bout.",
"q": "Comment l'uranium permet-il de dater une roche ?",
"r": "Il se transforme en plomb à un rythme connu, comme un sablier."
}
]
},
{
"t": "Les armes",
"d": "De la lance à la dissuasion, et leurs conséquences.",
"l": [
{
"t": "Avant la guerre, la chasse",
"h": "Un ancêtre de Tom fait face à un cheval sauvage. À mains nues, il n'a aucune chance. Avec un long bâton pointu, il garde ses distances. Les premières armes servent sans doute surtout à manger et à se défendre des bêtes. En Allemagne, on a retrouvé des lances en bois près d'os de chevaux. Une étude de 2025 leur donne environ 200 000 ans. Toute arme suit ce principe : frapper plus loin ou plus fort que le corps. Un jour, elle se tourne aussi contre des humains. Au Soudan, un cimetière d'au moins 13 000 ans garde les traces de violences répétées. La date des premières guerres reste débattue.",
"i": "Une arme prolonge le bras, et c'est celui qui la tient qui choisit la cible.",
"v": "Ötzi est un homme mort dans les Alpes il y a environ 5 300 ans, puis conservé par la glace. On l'a trouvé en 1991. Il a fallu dix ans pour voir la pointe de flèche dans son épaule. Quelqu'un l'avait visé dans le dos.",
"q": "À quoi servaient sans doute surtout les premières lances connues ?",
"r": "À chasser et à se défendre des animaux."
},
{
"t": "L'épée, faite pour combattre des humains",
"h": "La hache de Tom coupe du bois. Son couteau tranche du pain. L'épée, elle, ne sert presque qu'à blesser des humains. Les plus anciennes connues, trouvées en Turquie, ont environ 5 000 ans. Pourquoi si tard ? La pierre casse quand on la taille trop longue. Le cuivre est trop mou. Le bronze, un mélange de métaux, est plus dur et se coule dans un moule. Mais ses métaux viennent souvent de très loin. Il faut des marchands, des artisans et un chef capable de payer. L'arme devient alors un signe de rang. Le fer, dont le minerai est bien plus répandu, armera plus tard des troupes nombreuses.",
"i": "Une arme raconte aussi une société : qui possède le métal possède souvent le pouvoir.",
"v": "Dans la tombe de Toutankhamon, mort il y a plus de 3 300 ans, reposait un poignard en fer. L'analyse montre un métal venu d'une météorite, donc tombé du ciel. À l'époque, les Égyptiens ne produisaient presque pas de fer. C'était un trésor.",
"q": "Pourquoi le bronze donnait-il du pouvoir aux chefs ?",
"r": "Ses métaux venaient de loin et coûtaient cher, donc peu de gens pouvaient en avoir."
},
{
"t": "L'arc et le mur",
"h": "Un enfant du village tend lentement un élastique, puis le lâche. L'arc fait cela : il stocke un effort lent et le rend très vite. Des pointes trouvées en Afrique du Sud suggèrent des flèches depuis environ 60 000 ans. On voulait chasser sans s'approcher. Face aux tirs, les humains élèvent des murs. Au Moyen Âge, le château de pierre permet à une petite garnison, un groupe de défenseurs, de tenir longtemps. L'assaut coûte cher : l'assiégeant préfère souvent attendre que la faim fasse céder. Les paysans autour paient le prix, avec des récoltes brûlées ou volées. Chaque progrès de l'attaque appelle ainsi une défense, et l'inverse.",
"i": "L'histoire des armes est une course entre ce qui frappe et ce qui protège.",
"v": "En 1139, un concile, une grande réunion de l'Église, condamne l'usage de l'arc et de l'arbalète contre des chrétiens. L'interdiction a peu d'effet et ne protège pas tout le monde. Mais l'idée est ancienne : même en guerre, tout ne serait pas permis.",
"q": "Pourquoi l'assiégeant préférait-il souvent attendre ?",
"r": "L'assaut coûtait cher, alors que la faim pouvait faire céder le château."
},
{
"t": "La poudre née d'un rêve d'immortalité",
"h": "Un guérisseur du village cherche une potion pour vivre toujours. Il met le feu à son atelier. L'image résume l'histoire de la poudre noire. En Chine, vers le IXe siècle, des alchimistes mêlent des substances pour prolonger la vie ou transformer les métaux. Certains textes préviennent que des mélanges s'enflamment dangereusement. Le nom chinois en garde la trace : « remède de feu ». La poudre brûle si vite qu'elle produit d'un coup beaucoup de gaz chaud. Enfermé, ce gaz pousse tout ce qui le retient. Dès 1044, un livre militaire chinois en parle. Viennent ensuite des flèches enflammées, des bombes, puis des tubes qui crachent du feu.",
"i": "Une découverte peut servir au contraire de ce que cherchait son auteur.",
"v": "On entend que les Chinois n'en faisaient que des feux d'artifice. C'est faux : ils l'ont utilisée à la guerre très tôt. La poudre atteint le monde musulman et l'Europe au XIIIe siècle. Le chemin exact, sans doute lié aux échanges et aux conquêtes mongoles, reste discuté.",
"q": "Que cherchaient les alchimistes chinois ?",
"r": "À prolonger la vie, et parfois à transformer des métaux."
},
{
"t": "Le canon fait tomber les murs",
"h": "Pendant mille ans, les grands murs de Constantinople, aujourd'hui Istanbul, ont arrêté presque tous les assauts. En 1452, un fondeur nommé Orban propose ses canons à l'empereur de la ville. Les caisses sont vides. Il se tourne vers le sultan ottoman Mehmed II, qui paie bien. En 1453, après environ 53 jours de siège, la ville tombe. Les canons ont ouvert des brèches, mais le nombre et l'organisation ont compté aussi. Un canon est un tube fermé d'un côté : les gaz de la poudre n'ont qu'une sortie, et le boulet part avec eux. Au village aussi, l'artisan qu'on ne paie pas part chez le voisin.",
"i": "Une technique ne gagne pas seule : il faut de l'argent, des hommes et une organisation.",
"v": "Les murs hauts sont devenus des cibles. On a donc construit des forts bas, épais, en forme d'étoile, comme ceux de Vauban. Douze sont inscrits au patrimoine mondial. Ils coûtaient très cher, et il fallait lever plus d'impôts. Des historiens y voient une cause des États modernes.",
"q": "Pourquoi Orban n'a-t-il pas travaillé pour Constantinople ?",
"r": "L'empereur n'avait pas de quoi le payer."
},
{
"t": "Le fusil et l'armée de citoyens",
"h": "Pour bien tirer à l'arc, Tom doit s'entraîner des années. Avec une arme à feu, quelques semaines suffisent. Les premières, au XVe siècle, sont lentes et peu précises. Mais des rangs entiers tirent ensemble, et le nombre compense. Les rois paient alors des soldats de métier. En 1793, la France révolutionnaire est attaquée de toutes parts. Le 23 août, elle décrète la levée en masse. Les jeunes hommes non mariés partent combattre. Les autres fabriquent, soignent ou ravitaillent. La guerre devient l'affaire de tout le peuple. En un an, l'armée compte environ 750 000 hommes présents. Les autres pays finiront par appeler, eux aussi, leurs habitants.",
"i": "Quand tout le peuple fait la guerre, les armées grandissent, et les morts aussi.",
"v": "On demandait à ces citoyens leur vie, et ils demandaient des droits. Mais l'échange restait inégal. Réquisitionnées pour coudre des tentes et soigner, les femmes n'ont voté en France qu'en 1945. En France, l'appel obligatoire a été suspendu par une loi de 1997.",
"q": "Pourquoi l'arme à feu a-t-elle permis de grandes armées ?",
"r": "On apprenait à s'en servir bien plus vite que de l'arc."
},
{
"t": "La mitrailleuse et la guerre enterrée",
"h": "Imagine dix faucheurs remplacés par une seule machine dans le champ de Tom. La mitrailleuse fait cela avec les tireurs. En 1884, Hiram Maxim utilise le recul, la secousse de chaque tir, pour recharger l'arme toute seule. Les armées coloniales s'en servent d'abord contre des peuples peu armés, en Afrique notamment. En 1914, les Européens la retrouvent en face d'eux. Traverser un terrain découvert devient presque suicidaire. On creuse donc des tranchées, de la mer du Nord à la Suisse. Le 1er juillet 1916, sur la Somme, 19 240 soldats britanniques meurent en une journée. Sur l'ensemble de la guerre, les obus blessent pourtant davantage que les balles.",
"i": "Quand la défense devient plus forte que l'attaque, la guerre s'enlise et use des millions de vies.",
"v": "L'Américain Richard Gatling avait créé une arme à tir rapide vers 1861. Il a écrit plus tard qu'il espérait réduire la taille des armées, et donc les morts. C'est l'inverse qui s'est produit. Méfie-toi de l'arme censée rendre la guerre plus douce.",
"q": "Pourquoi les soldats de 1914 se sont-ils enterrés dans des tranchées ?",
"r": "Parce que traverser à découvert sous les tirs était presque suicidaire."
},
{
"t": "Les gaz, puis l'interdit",
"h": "Au village, un puits empoisonné ferait peur à tous, amis compris. En 1899, des États promettent de ne pas utiliser d'obus à gaz toxiques. Mais la guerre de 1914 s'enlise, et chacun cherche à briser les tranchées. Le 22 avril 1915, près d'Ypres, en Belgique, l'armée allemande libère un nuage de chlore. Il attaque les poumons. L'autre camp répond bientôt de la même façon. Les gaz tuent environ 90 000 personnes pendant la guerre. Ils en blessent beaucoup plus, parfois à vie. Ils ne donnent pourtant la victoire à personne. En 1925, un accord signé à Genève interdit leur emploi. Il sera violé, mais l'interdit s'est peu à peu renforcé.",
"i": "Une règle violée n'est pas inutile : elle permet de nommer le crime et de resserrer l'interdit.",
"v": "Le chimiste Fritz Haber a supervisé l'attaque d'Ypres. Le même homme a rendu possibles les engrais modernes, qui aident à nourrir des milliards d'humains. Depuis 1997, un traité interdit même de posséder ces armes. En 2023, les derniers stocks déclarés ont été détruits.",
"q": "Que s'est-il passé près d'Ypres le 22 avril 1915 ?",
"r": "L'armée allemande a lâché un nuage de chlore sur les tranchées ennemies."
},
{
"t": "La bombe et l'équilibre de la peur",
"h": "Deux voisins ennemis vivent dans une grange pleine de paille. Chacun tient une allumette. Aucun n'ose l'allumer. En 1939, des savants craignent une bombe atomique nazie. Les États-Unis lancent ensuite un immense projet secret. L'arme libère d'un coup l'énergie des noyaux, vue dans « La rumeur dans le noyau ». Les 6 et 9 août 1945, ils frappent Hiroshima et Nagasaki. Entre 110 000 et 210 000 personnes environ meurent avant la fin de l'année, surtout des civils. En 1949, l'Union soviétique a aussi sa bombe. Naît la dissuasion : menacer d'une riposte terrible pour empêcher l'attaque. Certains lui attribuent l'absence de grande guerre. D'autres parlent surtout de chance.",
"i": "La dissuasion fonctionne tant que personne ne se trompe et que chacun croit à la riposte.",
"v": "Le 26 septembre 1983, un système soviétique annonce des missiles américains. L'officier Stanislav Petrov juge l'alerte fausse. Il a raison : des reflets du Soleil sur des nuages avaient trompé un satellite. Début 2026, neuf pays possédaient environ 12 200 têtes nucléaires, selon l'institut suédois SIPRI.",
"q": "Quel est le principe de la dissuasion ?",
"r": "Menacer d'une riposte terrible pour que l'autre n'ose pas attaquer."
},
{
"t": "Le drone et la règle",
"h": "En 1849, l'armée autrichienne envoie sur Venise des ballons sans équipage, chargés de bombes. Le vent en renvoie certains vers elle. L'idée du drone est donc ancienne : frapper sans exposer de pilote. Caméras et liaisons radio bon marché l'ont rendue courante. Mais des civils vivent sous ce bruit. Même au village, une bagarre a des règles : on ne frappe pas l'enfant qui passe. En 1859, le Suisse Henry Dunant voit des milliers de blessés abandonnés à Solférino. De son combat naissent la Croix-Rouge et, en 1864, la première convention de Genève. Le droit de la guerre impose d'épargner civils, blessés et prisonniers.",
"i": "L'arme change, la règle reste : distinguer le combattant du civil, et répondre de ses actes.",
"v": "Et si une machine choisissait seule qui tuer ? En novembre 2026, à Genève, 128 pays ont accepté de préparer des règles en deux ans. Ils ne sont pas d'accord pour les rendre obligatoires. La question centrale tient en peu de mots : qui serait responsable ?",
"q": "Qui le droit de la guerre demande-t-il d'épargner ?",
"r": "Les civils, les blessés et les prisonniers."
}
]
},
{
"t": "Les repas",
"d": "D'où vient ce que tu manges, ce que ton corps en fait.",
"l": [
{
"t": "Le feu, première cuisine du monde",
"h": "Avant Léa et son four, il y a eu une braise. Des ancêtres ont d'abord profité de feux allumés par la foudre. En Israël, des dents de poisson suggèrent une cuisson douce il y a environ 780 000 ans. À Barnham, en Angleterre, des humains semblent avoir allumé eux-mêmes un feu il y a 400 000 ans. Pourquoi cuire ? La chaleur ramollit les racines et tue beaucoup de microbes. Elle déplie aussi les longues chaînes des aliments, comme on démêle une pelote. Ton ventre a donc moins de travail. La marmite digère un peu à ta place.",
"i": "Cuire, c'est commencer la digestion en dehors du corps.",
"v": "Croque une carotte crue, puis une carotte cuite, et compte tes bouchées. Certains chercheurs pensent que la cuisson a aidé notre cerveau à grandir. L'idée est séduisante, mais elle reste discutée, car les traces de feux très anciens sont rares.",
"q": "Pourquoi un aliment cuit demande-t-il souvent moins de travail au ventre ?",
"r": "La chaleur l'a déjà ramolli et a déplié une partie de ses longues chaînes."
},
{
"t": "Le pain est plus vieux que les champs",
"h": "Tom croit que son métier a précédé celui de Léa. Surprise : c'est peut-être l'inverse ! En Jordanie, on a retrouvé des miettes brûlées vieilles d'environ 14 400 ans. Des chasseurs-cueilleurs avaient cuit une galette de céréales sauvages, 4 000 ans avant l'agriculture. Le pain se transporte bien et il nourrit. Le pain gonflé est venu plus tard. Des levures, des êtres vivants minuscules, mangent les sucres de la pâte. Elles rejettent du gaz. Le gluten, un filet élastique né de la farine mouillée, retient ce gaz. Chaque trou de la mie est une bulle restée prisonnière.",
"i": "Le pain lève parce que des êtres vivants y soufflent du gaz, qu'un filet élastique retient.",
"v": "Regarde la mie d'une baguette : tu vois la forme des bulles. Autre surprise, une partie de la bonne odeur vient de la croûte. Elle brunit quand sucres et protéines réagissent ensemble à la chaleur. Le steak grillé brunit de la même façon.",
"q": "D'où viennent les trous dans la mie ?",
"r": "Du gaz rejeté par les levures et retenu par le gluten."
},
{
"t": "Le sel, frigo d'avant le frigo",
"h": "L'hiver approche et Tom a tué un cochon. Sans sel, la viande pourrit vite. Voilà pourquoi des hommes ont creusé la montagne pour en trouver. À Hallstatt, en Autriche, des mineurs utilisaient déjà un escalier de bois il y a plus de 3 000 ans. On l'a retrouvé, conservé par le sel lui-même. Comment ça marche ? Le sel attire l'eau hors de la viande. Il retient aussi celle qui reste. Les microbes ont besoin d'eau pour grandir. Ils se retrouvent comme des poissons dans un étang presque sec : beaucoup meurent ou s'arrêtent.",
"i": "Le sel conserve parce qu'il prive les microbes de l'eau dont ils ont besoin.",
"v": "On raconte que les soldats romains étaient payés en sel. Aucun texte antique connu ne le prouve. Le mot « salaire » vient d'un mot latin lié au sel, sans qu'on sache pourquoi. En France, l'impôt sur le sel, supprimé en 1790, revient sous Napoléon en 1806.",
"q": "Que fait le sel aux microbes de la viande ?",
"r": "Il les prive d'eau, donc ils meurent ou cessent de grandir."
},
{
"t": "Les épices, des armes devenues trésors",
"h": "Une plante ne peut pas courir. Pour se défendre, beaucoup fabriquent des produits forts en goût. Nous en avons fait des épices. Au Moyen Âge, le poivre vient d'Inde et passe par de nombreux marchands. Chacun ajoute son prix, comme si dix voisins revendaient le pain de Léa. En 1498, Vasco de Gama atteint l'Inde par la mer pour acheter plus près de la source. Le piment, lui, vient d'Amérique. Il ne brûle pas vraiment la langue. Sa molécule appuie sur le capteur qui signale la chaleur. Ton cerveau croit donc à un feu qui n'existe pas.",
"i": "Le goût des épices vient souvent de la défense d'une plante, et le piquant est une fausse alerte au feu.",
"v": "Les oiseaux sentent très peu ce feu : ils mangent les piments et sèment les graines plus loin. Autre idée fausse : les épices cachaient la viande pourrie. Elles coûtaient bien plus cher que la viande fraîche, donc les historiens n'y croient guère.",
"q": "Pourquoi le piment donne-t-il une impression de brûlure ?",
"r": "Sa molécule active le capteur qui sert à signaler la chaleur."
},
{
"t": "Le sucre, d'un roseau à une betterave",
"h": "La canne à sucre a sans doute été cultivée d'abord en Nouvelle-Guinée, où l'on mâchait la tige. Plus tard, en Inde, on apprend à cuire son jus pour obtenir des cristaux. Le sucre voyage enfin et se garde. Longtemps rare en Europe, il devient courant au prix du travail forcé des esclaves. En 1747, le chimiste Marggraf trouve le même sucre dans la betterave. Une première usine ouvre en Silésie vers 1801. Pourquoi aimons-nous tant ce goût ? Dans la nature, sucré veut souvent dire énergie. Chez Léa, cette vieille boussole nous mène droit à la vitrine.",
"i": "Notre goût du sucré vient d'un monde où il était rare, et nous vivons dans un monde où il abonde.",
"v": "L'Organisation mondiale de la santé conseille de garder les sucres ajoutés, le miel et les jus sous 10 % de l'énergie du jour. Les fruits entiers ne sont pas visés. Lis une étiquette de sauce tomate : tu y trouveras souvent du sucre.",
"q": "Pourquoi le goût sucré nous attire-t-il autant ?",
"r": "Dans la nature, il signalait souvent une nourriture riche en énergie."
},
{
"t": "La pomme de terre et la tomate, deux étrangères",
"h": "Imagine la cuisine italienne sans tomate et les frites sans pomme de terre. C'était l'Europe d'avant 1492. La pomme de terre vient des Andes. Là-bas, on la laissait geler la nuit, puis sécher, pour la garder des années. La tomate cultivée arrive du Mexique. Au village, Tom se méfie : ces plantes ressemblent à des cousines toxiques. La première recette connue de sauce tomate, imprimée à Naples, date de 1692. La pomme de terre gagne parce qu'elle nourrit beaucoup de monde sur peu de terre. Son trésor est sous le sol : c'est une réserve d'énergie pour la plante.",
"i": "Un aliment nouveau met parfois des siècles à passer de la méfiance à la tradition.",
"v": "Deux économistes estiment que la pomme de terre explique environ un quart de la hausse de population de l'Ancien Monde entre 1700 et 1900. Quant à Parmentier et son champ gardé exprès pour attirer les voleurs, l'histoire est belle, mais peu sûre.",
"q": "Pourquoi la pomme de terre a-t-elle fini par s'imposer ?",
"r": "Elle nourrit beaucoup de monde sur une petite surface."
},
{
"t": "Café et thé, le même réveil inventé deux fois",
"h": "Des feuilles de thé dormaient dans la tombe d'un empereur chinois mort il y a plus de 2 100 ans. Le café, né en Afrique, est bu au Yémen au XVe siècle. Des religieux s'en servent pour prier la nuit. La célèbre histoire du berger et de ses chèvres excitées n'est écrite qu'en 1671 : c'est une légende. Pourquoi ces plantes font-elles de la caféine ? Elle éloigne des insectes et gêne les graines voisines. Dans ta tasse, elle bloque un signal de fatigue. Malik boit donc, au petit déjeuner, l'arme d'un arbuste.",
"i": "La caféine est une défense de plante que nous avons transformée en rituel.",
"v": "En 2014, l'étude des gènes du caféier a montré une surprise. Le café et le thé ont acquis la caféine chacun de leur côté. C'est comme si Ada et un inconnu, à mille kilomètres, inventaient la même serrure sans se parler.",
"q": "À quoi la caféine sert-elle à la plante ?",
"r": "À éloigner des insectes et à gêner les graines concurrentes."
},
{
"t": "La boîte de conserve est née avant l'ouvre-boîte",
"h": "Vers 1800, une armée en marche manque souvent de vivres frais. Nicolas Appert, un confiseur français, enferme des aliments dans du verre, puis chauffe le tout. Ça marche ! L'État le récompense et il publie sa méthode en 1810. Pourtant, il ignore pourquoi elle fonctionne. Pasteur éclairera les microbes un demi-siècle plus tard. La chaleur les détruit, et le bouchon empêche les nouveaux d'entrer. C'est une maison vidée de ses voleurs, puis fermée à clé. La boîte en métal est brevetée la même année, en 1810. Les vrais ouvre-boîtes n'arrivent que dans les années 1850. Avant, on prenait un marteau et un burin.",
"i": "Conserver un aliment, c'est chasser ou freiner les microbes, puis les empêcher de revenir.",
"v": "Le froid agit autrement : il ralentit les microbes sans les tuer tous. Un plat oublié sur la table ne redevient donc pas sain au réfrigérateur. En 1876, un navire français, le Frigorifique, porta de la viande refroidie jusqu'à Buenos Aires.",
"q": "Quelle est la différence entre la conserve et le froid ?",
"r": "La conserve détruit les microbes par la chaleur, le froid les ralentit seulement."
},
{
"t": "Le restaurant était d'abord un bouillon",
"h": "À Paris, vers 1760, un « restaurant » se boit : c'est un bouillon censé restaurer les forces. Des maisons le servent à des clients fragiles. Dans une auberge, on mange alors le plat du jour, à heure fixe, à la table commune. Ces maisons proposent autre chose : ta table, ton heure, ton choix. Imagine Léa qui demande « Que veux-tu ? » au lieu de poser la même soupe devant tous. L'idée plaît et déborde vite du bouillon. On écrit alors une carte avec des prix. Le client sait avant de commander ce qu'il va payer.",
"i": "Le restaurant n'a pas inventé le repas dehors, il a inventé le choix.",
"v": "On cite souvent un certain Boulanger comme premier restaurateur, en 1765. L'historienne Rebecca Spang a fouillé les archives sans trouver de preuve directe. Elle met plutôt en avant Roze de Chantoiseau. Autre surprise : les restaurants existaient déjà avant la Révolution.",
"q": "Que voulait dire « restaurant » au départ ?",
"r": "Un bouillon censé redonner des forces."
},
{
"t": "Le voyage d'un repas dans ton corps",
"h": "En 1822, un trappeur canadien, Alexis Saint-Martin, reçoit un coup de fusil. Il survit, avec un trou dans l'estomac. Le médecin William Beaumont y plonge des aliments au bout d'un fil et regarde. Une recherche précieuse, mais menée sur un homme qui dépendait de lui. Il voit que l'estomac brasse et dissout avec un jus acide. La suite se joue dans l'intestin. Là, le repas est découpé en morceaux assez petits pour entrer dans le sang. Comme au marché du village, tout est déballé, trié, puis livré. Ce que tu ne digères pas nourrit en partie tes bactéries.",
"i": "Digérer, c'est découper un repas en pièces assez petites pour les livrer à tout le corps.",
"v": "En 2019, 20 adultes ont mangé environ 500 calories de plus par jour avec des produits très transformés. L'étude est solide, mais petite et courte. L'ensemble des repas compte plus qu'un aliment miracle. Pour un régime ou une maladie, vois un médecin ou un diététicien.",
"q": "Où les morceaux du repas passent-ils surtout dans le sang ?",
"r": "Dans l'intestin."
}
]
},
{
"t": "Le sommeil",
"d": "Pourquoi tu dors, et ce qui arrive sinon.",
"l": [
{
"t": "Même une méduse fait la nuit",
"h": "Dormir semble absurde. Pendant ce temps, Tom ne surveille ni ses poules ni le loup. Pourtant, presque tous les animaux étudiés dorment. En 2017, des chercheurs ont observé une méduse sans cerveau. La nuit, elle bat moins vite et réagit plus lentement. Si on la dérange, elle est ramollie le lendemain. Le sommeil est donc peut-être plus vieux que le cerveau. Pourquoi existe-t-il ? On économise de l'énergie, on répare, on règle les liens entre les neurones, ces cellules qui échangent des signaux. Mais aucune explication ne suffit seule. Le mystère reste ouvert, et tu y plonges chaque soir.",
"i": "Le sommeil doit être vital, puisque la nature le garde malgré le danger, mais on ne sait pas encore tout dire de son rôle.",
"v": "Des manchots à jugulaire qui couvent leur œuf dorment par éclairs de 4 secondes. Ils le font plus de 10 000 fois par jour, soit environ 11 heures. Le dauphin, lui, endort une moitié de son cerveau à la fois.",
"q": "Pourquoi la méduse intéresse-t-elle les chercheurs du sommeil ?",
"r": "Elle semble dormir sans avoir de cerveau."
},
{
"t": "L'horloge cachée dans ton corps",
"h": "En 1729, le savant Mairan enferme une plante dans le noir. Ses feuilles continuent de s'ouvrir le jour et de se fermer la nuit. Comme si le coq du village chantait à l'heure au fond d'une cave ! Le vivant porte donc sa propre horloge. Elle sert à prévoir : ton corps se prépare au matin avant le réveil. Comment ? Dans tes cellules, des gènes, qui sont des recettes, fabriquent des protéines. Quand il y en a trop, elles bloquent leur propre recette. Puis elles disparaissent, et tout repart. Un tour dure environ 24 heures.",
"i": "Ton corps ne suit pas seulement le jour, il le prévoit.",
"v": "En 1962, Michel Siffre vit deux mois dans un gouffre, sans montre. Quand on l'appelle le 14 septembre, il se croit le 20 août. Son corps gardait pourtant un rythme proche de 24 heures. Des mesures de 1999 donnent en moyenne 24 heures et 11 minutes.",
"q": "Qu'a montré la plante de Mairan ?",
"r": "Que son rythme continue même dans le noir, donc qu'il vient de l'intérieur."
},
{
"t": "La lumière remet ton horloge à l'heure",
"h": "L'horloge de l'école retarde un peu chaque jour. Malik la recale donc chaque matin. Ton horloge interne a le même défaut, et c'est la lumière qui la recale. Une découverte étrange a aidé à le comprendre. En 1998, un pigment sensible à la lumière est trouvé dans la peau d'une grenouille. On le retrouve ensuite au fond de nos yeux, dans quelques cellules spéciales. Elles servent peu à voir les formes. Elles disent surtout au cerveau : « Il fait jour. » La lumière du matin tend à avancer l'horloge. Celle du soir tend à la retarder.",
"i": "Tes yeux servent à voir, mais aussi à dire l'heure à ton corps.",
"v": "Sors un moment le matin : dehors, même un ciel gris éclaire bien plus qu'un salon. Et l'écran ? Selon une synthèse de 11 études, sa lumière retardait l'endormissement de moins de 3 minutes en moyenne. Le vrai voleur est souvent la vidéo suivante.",
"q": "Que fait la lumière du matin à l'horloge interne ?",
"r": "Elle la recale et tend à l'avancer."
},
{
"t": "Ta nuit se joue en plusieurs actes",
"h": "Longtemps, on a cru que dormir ressemblait à une lampe éteinte. En 1953, à Chicago, Eugene Aserinsky et Nathaniel Kleitman publient une surprise. Aserinsky avait étudié, entre autres, son propre fils endormi. Par moments, les yeux s'agitent sous les paupières et le cerveau s'active. À Lyon, Michel Jouvet appelle cet état le sommeil paradoxal : cerveau vif, muscles presque tous bloqués. Ta nuit alterne sommeil léger, profond, puis paradoxal. Un tour dure autour de 90 minutes, avec de gros écarts. Comme au théâtre du village, les actes changent : le profond domine au début, le paradoxal vers la fin.",
"i": "Le sommeil n'est pas une pause unique, c'est une suite d'états qui reviennent.",
"v": "Te coucher très tard ou te lever très tôt ne coupe pas la même partie de la nuit. Méfie-toi des applications qui calculent ton réveil par tranches de 90 minutes : tes cycles n'ont pas tous cette durée.",
"q": "Pourquoi parle-t-on de sommeil « paradoxal » ?",
"r": "Le cerveau est très actif alors que les muscles sont presque tous bloqués."
},
{
"t": "Parler à quelqu'un qui rêve",
"h": "Les Anciens lisaient dans les rêves des messages des dieux. En 1900, Freud y cherche des désirs cachés, une idée difficile à vérifier. Les laboratoires ont ensuite réveillé des dormeurs pour leur demander de raconter. On rêve beaucoup en sommeil paradoxal, mais pas seulement là. Le cerveau mélange des souvenirs, des peurs et des lieux. Imagine Malik qui raconte une histoire avec des pages prises dans dix livres. Pourquoi faisons-nous cela ? Trier des émotions, s'entraîner au danger, ou simple effet secondaire : personne ne l'a prouvé. Et si tu ne cours pas dans ton lit, c'est que tes muscles sont bloqués.",
"i": "On sait de mieux en mieux comment on rêve, mais pas encore vraiment pourquoi.",
"v": "En 2021, quatre équipes ont posé des questions à 36 personnes pendant leur sommeil. Certaines savaient qu'elles rêvaient. Elles ont répondu juste dans environ 18 % des essais, par des mouvements des yeux ou du visage. Par exemple, elles résolvaient un petit calcul !",
"q": "À quoi servent les rêves, selon la science d'aujourd'hui ?",
"r": "On ne le sait pas encore : il y a plusieurs hypothèses, aucune n'est prouvée."
},
{
"t": "Une odeur de rose pour mieux se souvenir",
"h": "En 1924, deux chercheurs font apprendre des syllabes sans sens. Après une période de sommeil, on en oublie moins qu'après le même temps éveillé. Pourquoi ? Première idée : dormir protège, car rien de nouveau ne vient gêner. Deuxième idée : le cerveau rejoue ce qu'il a appris. En 2007, des volontaires apprennent des emplacements en respirant une odeur de rose. On la diffuse encore pendant leur sommeil profond. Au réveil, ils se souviennent mieux. C'est comme un chemin du village : le parcourir de nouveau le rend plus net. L'effet du sommeil existe, mais il est souvent modeste et varie selon les études.",
"i": "Dormir après avoir appris aide à garder, mais ne remplace pas l'apprentissage.",
"v": "Apprends dix mots le soir, dors, puis teste-toi le matin sans regarder. C'est plus utile que de sacrifier la nuit entière à réviser. En revanche, rien ne montre qu'un cours écouté en dormant peut remplacer l'étude.",
"q": "Quand l'odeur de rose a-t-elle aidé la mémoire ?",
"r": "Quand on l'a diffusée de nouveau pendant le sommeil profond."
},
{
"t": "Fatigué au point de ne plus le voir",
"h": "Vers le Nouvel An 1964, Randy Gardner, 17 ans, reste éveillé 11 jours pour un projet scolaire. Il devient irritable et pense mal. Ce record est trop dangereux pour être imité. Mais le piège ordinaire est plus discret. En 2003, des volontaires passent 6 heures au lit chaque nuit, pendant deux semaines. À la fin, leur attention est parfois aussi abîmée qu'après deux nuits blanches. Pourtant, ils se sentent à peine plus fatigués. C'est une lampe qui baisse très lentement : Ada croit que l'atelier est encore bien éclairé. Le cerveau épuisé juge mal son propre état.",
"i": "Le manque de sommeil abîme aussi l'outil qui te sert à voir que tu manques de sommeil.",
"v": "Après 17 à 19 heures sans dormir, des tests donnent parfois des résultats proches de 0,5 gramme d'alcool par litre de sang. C'est la limite générale au volant en France. Si tu piques du nez, arrête-toi : ouvrir la fenêtre ne suffit pas.",
"q": "Pourquoi se fier à son impression est-il risqué quand on dort trop peu ?",
"r": "On s'habitue à la sensation, alors que l'attention continue de baisser."
},
{
"t": "La sieste n'est pas une paresse",
"h": "Le mot « sieste » vient du latin « sexta », la sixième heure, vers midi. Les Romains nommaient ainsi le milieu du jour. Le coup de mou de l'après-midi ne vient pas seulement du repas : l'horloge interne y participe. Dans une étude publiée en 1994, la NASA laisse des pilotes de ligne dormir pendant un long vol, chacun son tour. Ils dorment environ 26 minutes et restent ensuite plus vigilants que les autres. Une sieste vide une partie de la fatigue, comme Tom qui pose son sac à mi-pente. Mais un réveil en plein sommeil profond peut laisser tout pâteux.",
"i": "Une courte sieste rend de l'attention, elle ne rembourse pas une nuit perdue.",
"v": "Une synthèse de 11 études, sur 381 personnes, trouve surtout un gain de vigilance. La plupart ont été faites en laboratoire. Garde un moment pour bien te réveiller avant de conduire. Si tu dors mal la nuit, une sieste longue ou tardive peut aggraver le problème.",
"q": "Pourquoi une sieste peut-elle laisser pâteux ?",
"r": "Parce qu'on peut être réveillé en plein sommeil profond."
},
{
"t": "Le café cache la fatigue, l'alcool casse la nuit",
"h": "En 1819, le poète Goethe donne des grains de café au chimiste Runge. Celui-ci en tire bientôt la caféine. Pourquoi tient-elle éveillé ? Au fil de la journée, une substance, l'adénosine, s'accumule et pousse au sommeil. Elle se pose sur le cerveau comme une clé dans une serrure. La caféine prend la place de la clé, mais n'ouvre rien. La fatigue frappe toujours à la porte de Léa, qui ne l'entend plus. L'alcool fait l'inverse : il peut endormir plus vite. Mais il retarde et réduit le sommeil paradoxal.",
"i": "La caféine masque la fatigue et l'alcool imite le sommeil : aucun des deux ne repose.",
"v": "En 2013, 12 personnes ont pris une forte dose de caféine, 6 heures avant le coucher. Elles ont perdu plus d'une heure de sommeil, souvent sans s'en rendre compte. L'étude est petite. La sensibilité varie beaucoup : teste une semaine sans café l'après-midi.",
"q": "Que fait la caféine à l'adénosine ?",
"r": "Elle prend sa place, donc le cerveau n'entend plus le signal de fatigue."
},
{
"t": "Se réveiller la nuit n'est pas toujours grave",
"h": "Nora se réveille à trois heures et panique. Or, dans des textes européens d'avant l'électricité, l'historien Roger Ekirch a trouvé un « premier » et un « second » sommeil. Entre les deux, on priait ou on bavardait. Était-ce la règle partout ? Non : trois peuples vivant sans électricité, suivis en 2015, dormaient plutôt d'une traite. Il n'existe donc pas une seule nuit naturelle. Beaucoup d'idées fausses naissent de cette envie de règle unique. Le piège, c'est la peur : plus Nora guette le sommeil, plus elle se tient éveillée. C'est comme chasser un chat pour l'attirer.",
"i": "Une nuit imparfaite est normale, une gêne qui dure mérite un avis médical.",
"v": "Consulte si tu dors mal au moins 3 nuits par semaine pendant 3 mois, ou avant si cela te pèse. Ronflements avec pauses, somnolence au volant : n'attends pas. Contre l'insomnie durable, une thérapie courte sur les habitudes et les pensées est conseillée en premier.",
"q": "Quand faut-il consulter sans attendre ?",
"r": "En cas de pauses en ronflant ou de somnolence au volant."
}
]
},
{
"t": "L'esprit",
"d": "La psychologie humaine, en profondeur.",
"l": [
{
"t": "Le jour où l'on a chronométré l'esprit",
"h": "Pendant des siècles, l'esprit appartient surtout aux philosophes. Ils réfléchissent, discutent, mais mesurent peu. En 1879, à Leipzig, Wilhelm Wundt ouvre un laboratoire souvent présenté comme le premier de psychologie. La date est un repère commode, car il y a eu des essais avant lui. Son idée : on peut étudier l'esprit avec des expériences. Au village, Ada allume une lampe. Tom appuie sur un bouton dès qu'il la voit. Puis il doit choisir entre deux boutons. Il met un peu plus de temps. Cette différence mesure, en gros, le coût d'un choix. Une pensée laisse donc une trace qu'on peut compter.",
"i": "La psychologie devient une science quand elle accepte de tester ses belles idées.",
"v": "En 2015, des chercheurs ont refait 100 expériences de psychologie. Un peu plus d'un tiers seulement redonnait un résultat net. Ce n'est pas la fin de cette science, c'est son ménage. Devant « une étude prouve », demande si quelqu'un l'a refaite.",
"q": "Pourquoi Tom met-il plus de temps avec deux boutons ?",
"r": "Son esprit doit faire un choix en plus, et ce choix prend du temps."
},
{
"t": "Les chiens de Pavlov n'écoutaient pas vraiment une cloche",
"h": "Vers 1900, le Russe Ivan Pavlov étudie la digestion, ce qui lui vaut un prix Nobel en 1904. Un détail le gêne : ses chiens salivent avant même de recevoir la viande. Au lieu de râler, il en fait son sujet. Il lance un métronome, puis donne à manger. Après plusieurs fois, le métronome seul fait saliver. La cloche célèbre n'a joué qu'un rôle rare, d'après son biographe. Pourquoi cela existe-t-il ? Prévoir aide à se préparer. Quand Léa ouvre son four, l'odeur suffit, et la moitié du village a déjà faim.",
"i": "Le cerveau relie ce qui arrive souvent ensemble, puis réagit au premier signe.",
"v": "Ce mécanisme sert aussi à soigner. Pour une peur des chiens, un psychologue peut aider à s'en approcher par étapes, en sécurité. Peu à peu, le cerveau apprend un nouveau lien : « chien » n'annonce plus forcément « danger ». La vieille peur peut parfois revenir.",
"q": "Pourquoi le métronome fait-il saliver les chiens ?",
"r": "Il a été suivi de nourriture plusieurs fois, donc il l'annonce."
},
{
"t": "Le singe qui préférait la douceur au lait",
"h": "Dans les années 1950, beaucoup pensent qu'un bébé aime sa mère parce qu'elle le nourrit. Harry Harlow retire de jeunes singes à leur mère, une expérience cruelle et très critiquée. Il leur donne deux mannequins. L'un, en fil de fer, porte le lait. L'autre, en tissu, n'offre rien à boire. Les petits passent presque tout leur temps contre le tissu. John Bowlby et Mary Ainsworth étudient alors ce lien chez l'enfant : l'attachement. L'adulte fiable sert de port. Au marché, la fille de Tom s'éloigne, se retourne, revient, puis repart plus loin. Rassurée, elle explore.",
"i": "Être rassuré ne rend pas dépendant, cela donne souvent le courage d'explorer.",
"v": "Des tests t'annoncent ton « style d'attachement » pour la vie ? Prudence. Une synthèse de 127 articles trouve une certaine stabilité, mais plus rien de net au-delà de 15 ans. L'enfance compte sans tout écrire. D'autres liens fiables peuvent changer la suite.",
"q": "Pourquoi les petits singes allaient-ils vers le mannequin en tissu ?",
"r": "Ils cherchaient un contact doux et rassurant, pas seulement du lait."
},
{
"t": "Ton cœur s'emballe, ton cerveau cherche pourquoi",
"h": "En 1884, le psychologue William James renverse la logique. Et si l'on avait peur parce que l'on tremble ? L'idée est trop simple, mais elle ouvre une piste : le corps participe à l'émotion. Se préparer à fuir ou à se battre aide à survivre. Mais un cœur rapide ne dit pas tout. Tom sent le sien cogner. Est-ce la côte, le café ou Léa qui sourit ? Son cerveau lit la scène et choisit un nom. En 1974, une étude sur un pont suspendu suggère qu'on peut prendre la peur pour de l'attirance. Elle est célèbre, mais petite et contestée.",
"i": "Une émotion mélange un corps qui s'agite et un cerveau qui interprète la situation.",
"v": "Lire les visages n'est pas une science exacte. D'après une grande revue de 2019, on fronce les sourcils moins d'une fois sur trois quand on est en colère. On les fronce aussi pour réfléchir. Au lieu de deviner, demande : « Comment tu te sens ? »",
"q": "Pourquoi un cœur rapide ne suffit-il pas à connaître une émotion ?",
"r": "Plusieurs causes le font battre vite, et le cerveau doit interpréter la situation."
},
{
"t": "Un souvenir se réécrit quand on le raconte",
"h": "En 1974, Elizabeth Loftus et John Palmer montrent un film d'accident. Ils demandent ensuite la vitesse des voitures. Avec le verbe « s'écraser », les gens l'estiment plus élevée qu'avec « se heurter ». Une semaine plus tard, on leur parle de verre brisé. Il n'y en avait pas. Pourtant, 32 % des gens du premier groupe disent en avoir vu, contre 14 % dans l'autre. Pourquoi ? La mémoire ne garde pas un film. Elle garde des morceaux et reconstruit. Malik recopie une vieille histoire dont il manque des pages. Il comble les trous, de bonne foi, avec ce qui paraît logique.",
"i": "On peut être sincère, précis, sûr de soi, et se tromper quand même.",
"v": "Après un accident, note tout de suite ce que tu as vu, avant d'en parler. On peut même créer de faux souvenirs d'enfance : une étude de 2023 en compte chez 35 % des participants. Mais des chercheurs jugent ce chiffre très exagéré.",
"q": "Pourquoi certains ont-ils « vu » du verre brisé ?",
"r": "Le mot employé a influencé leur mémoire, qui a comblé un trou."
},
{
"t": "Ta personnalité tient dans un dictionnaire",
"h": "Comment décrire Nora sans oublier l'essentiel ? En 1936, deux chercheurs américains ouvrent un gros dictionnaire. Leur pari : si un trait compte, les gens lui ont donné un mot. Ils en relèvent 17 953 ! D'autres trient ensuite les mots qui vont ensemble. Cinq grandes familles reviennent souvent : curiosité, sérieux, goût des autres, gentillesse et tendance à l'inquiétude. Ce ne sont pas des boîtes, plutôt cinq curseurs. Nora est un peu bavarde, très organisée, assez calme. La plupart des gens se trouvent vers le milieu. Et les curseurs peuvent bouger au cours de la vie.",
"i": "Tu n'es pas un type de personne, tu es un mélange de curseurs qui peuvent bouger.",
"v": "Le test MBTI te range parmi 16 types. Selon une analyse critique, jusqu'à la moitié des gens changent de case en le refaisant cinq semaines après. Si tu es au milieu, un rien te fait basculer. C'est un sujet de discussion, pas un outil pour recruter.",
"q": "Pourquoi des curseurs décrivent-ils mieux que des boîtes ?",
"r": "La plupart des gens sont vers le milieu, pas dans une case bien nette."
},
{
"t": "Vouloir n'est pas aimer",
"h": "En 1954, James Olds et Peter Milner placent un fil dans le cerveau d'un rat. S'il appuie sur un levier, il reçoit un petit courant. Il appuie encore et encore, parfois des centaines de fois par heure. On crie : « Le centre du plaisir ! » Plus tard, d'autres rats privés de dopamine, un messager du cerveau, ne vont plus manger. Pourtant, si on leur donne du sucre, leur visage semble encore l'aimer. Il y aurait donc deux systèmes. L'un pousse vers la chose, l'autre la savoure. Tom reprend une troisième part de tarte. Il la veut. L'aime-t-il encore ?",
"i": "L'envie te met en route, mais elle ne garantit pas que tu aimeras l'arrivée.",
"v": "On appelle souvent la dopamine « hormone du plaisir ». C'est trop simple : elle sert surtout à vouloir, à apprendre et à bouger. Avant d'ouvrir une application par réflexe, puis après, note ton plaisir sur 10. L'écart entre envie et plaisir peut surprendre.",
"q": "Que montrent les rats privés de dopamine ?",
"r": "Qu'on peut encore aimer un goût sans avoir l'élan d'aller le chercher."
},
{
"t": "Jalousie et colère : crier n'éteint pas le feu",
"h": "En 2014, 36 chiens voient leur maître caresser une peluche de chien. Beaucoup poussent, s'interposent, et un quart tente de mordre la peluche. Est-ce de la jalousie ? Les chercheurs pensent à une forme ancienne, sans savoir ce que ressent l'animal. L'envie désire ce que l'autre possède. La jalousie craint de perdre un lien à cause d'un rival. Tom voit sa femme rire avec Sam. Son cœur accélère, la colère monte. Il croit devoir se défouler et tape sur un coussin. Mais cela n'éteint pas le feu : son corps reste en alerte.",
"i": "La jalousie signale une peur de perdre, et la colère baisse quand le corps se calme.",
"v": "Une synthèse de 154 études le confirme : respirer lentement ou se détendre calme mieux que se défouler. Parle ensuite de ta peur, pas d'une accusation. Surveiller ou menacer n'est jamais une preuve d'amour. En France, le 3919 écoute les femmes victimes de violences.",
"q": "Quelle est la différence entre l'envie et la jalousie ?",
"r": "L'envie veut ce que l'autre a, la jalousie craint de perdre un lien."
},
{
"t": "Gagner au loto, et après ?",
"h": "En 1978, des psychologues interrogent 22 grands gagnants de loterie. Ils ne se disent pas nettement plus heureux que leurs voisins. On en tire une leçon célèbre : on s'habitue à tout. Pourquoi ? Le cerveau remarque surtout ce qui change. En entrant chez Léa, l'odeur du pain te ravit. Dix minutes plus tard, tu ne la sens plus. C'est l'habituation. Elle nous laisse libres de repérer la prochaine nouveauté. Mais l'étude était minuscule. En 2020, une enquête suédoise bien plus grande trouve autre chose. De gros gains augmentent un peu la satisfaction de vie, pendant plus de dix ans.",
"i": "On s'habitue à beaucoup de choses, mais pas à tout, ni complètement.",
"v": "L'habitude marche aussi dans la peine, avec des limites. Le chômage, par exemple, laisse souvent une trace durable, même après un nouvel emploi. Pour freiner l'habitude, espace un petit plaisir : le croissant du dimanche a plus de goût que celui de chaque matin.",
"q": "Pourquoi ne sent-on plus l'odeur du pain après dix minutes ?",
"r": "Le cerveau remarque surtout ce qui change et s'habitue au reste."
},
{
"t": "Soigner l'esprit sans chaînes ni honte",
"h": "À l'hôpital de Bicêtre, près de Paris, des malades étaient enchaînés. Des tableaux montrent le médecin Pinel qui les libère. En fait, c'est surtout le surveillant Jean-Baptiste Pussin qui supprime les chaînes, en 1797. En 1952, à Paris, un produit testé pour l'anesthésie calme des délires : les médicaments modernes de l'esprit commencent. Un trouble psychique n'est ni une faute ni un manque de volonté. Gènes, histoire, corps et difficultés de vie s'y mêlent. Si Tom se casse la jambe, personne ne lui dit de faire un effort. Parole, médicaments et entourage peuvent aider, souvent ensemble.",
"i": "Un trouble psychique est un problème de santé : il se comprend, se soigne et ne résume jamais quelqu'un.",
"v": "La schizophrénie n'est pas une double personnalité. Les personnes touchées subissent plus souvent la violence qu'elles ne la commettent. Si une souffrance dure ou gêne ta vie, parles-en à un médecin. Idées de suicide, pour toi ou un proche : appelle le 3114, gratuit, jour et nuit.",
"q": "Qui a surtout supprimé les chaînes à Bicêtre ?",
"r": "Le surveillant Jean-Baptiste Pussin, plus que le médecin Pinel."
}
]
},
{
"t": "Les plaisirs",
"d": "Musique, rire, sport, amour, fêtes.",
"l": [
{
"t": "Le rire est plus vieux que nous",
"h": "Malik chatouille son petit cousin, qui éclate de rire. Un jeune chimpanzé chatouillé fait presque pareil, avec un halètement joyeux. En 2009, des chercheurs ont comparé ces sons chez de grands singes et des bébés. Selon eux, notre rire viendrait d'un ancêtre commun, il y a plus de 10 millions d'années. Il existait donc bien avant la première blague. À quoi sert-il ? Sans doute à dire : « On joue, je ne t'attaque pas. » Le souffle se coupe en petits coups, sans qu'on le décide vraiment. Et il s'attrape comme un bâillement. Voilà pourquoi une salle entière peut rire ensemble.",
"i": "Le rire est d'abord un signal entre personnes, bien avant d'être une réponse à une blague.",
"v": "Le chercheur Robert Provine a écouté des gens rire dans la rue. La plupart des rires suivaient des phrases banales, pas des blagues. Et ses volontaires riaient environ trente fois plus en compagnie que seuls.",
"q": "Que dit probablement le rire dans un jeu ?",
"r": "« On joue, je ne t'attaque pas. »"
},
{
"t": "La danse, l'art qui ne laisse pas d'os",
"h": "C'est la fête au village. Dès que le tambour commence, le pied de Tom bouge tout seul. Depuis quand danse-t-on ? Personne ne le sait, car un geste ne laisse pas d'os. Des peintures anciennes sur des rochers semblent montrer des danseurs. Pourquoi danser ? Pour prier, séduire, guérir, fêter ou se sentir ensemble. Dans la tête, entendre et bouger sont deux voisins très liés. Le cerveau repère le rythme, devine le prochain coup et prépare le muscle. Quand tout le monde tombe juste en même temps, le groupe semble ne faire qu'un. De petites études observent qu'on se sent alors plus proches.",
"i": "Danser, c'est deviner le prochain battement et y arriver ensemble.",
"v": "À Strasbourg, en 1518, des dizaines de personnes, peut-être des centaines, ont dansé pendant des jours sans pouvoir s'arrêter. L'épisode est bien attesté. Sa cause reste discutée, souvent expliquée par la détresse et les croyances. Le nombre de morts est inconnu.",
"q": "Pourquoi ignore-t-on quand la danse est née ?",
"r": "Parce que les gestes ne laissent presque pas de traces."
},
{
"t": "La musique, des attentes que l'on fait vibrer",
"h": "Dans une grotte d'Allemagne, des chercheurs ont trouvé une flûte taillée dans un os de vautour. Elle a environ 35 000 à 40 000 ans. La voix a sûrement chanté avant, mais elle ne se conserve pas. Pourquoi jouer ? Pour bercer, prier, travailler en rythme ou rassembler. Aucune explication ne met tout le monde d'accord. Le mécanisme, lui, est clair au départ. Ada pince une corde, qui secoue l'air. Vite, le son est aigu. Lentement, il est grave. Ensuite, ton cerveau devine la suite. La mélodie lui donne raison, puis le surprend un peu. Ce jeu peut donner des frissons.",
"i": "La musique joue avec ce que ton oreille attend, en mélangeant répétition et surprise.",
"v": "Un os d'ours percé, trouvé en Slovénie, est parfois présenté comme une flûte de Néandertal. D'autres y voient des trous de dents d'animal : le débat continue. Réécoute une chanson aimée et repère l'instant précis qui te surprend encore.",
"q": "Qu'est-ce qui rend un son aigu ?",
"r": "Une vibration rapide."
},
{
"t": "Le parfum, un message porté par l'air",
"h": "L'odeur du pain de Léa traverse la place et Tom sourit. Sans le voir, il respire des morceaux de pain minuscules. Vers 1200 avant notre ère, une tablette de Mésopotamie cite déjà une parfumeuse, Tapputi. À l'origine, on brûle surtout des résines pour les dieux. Le mot vient d'ailleurs du latin et parle de fumée. On parfume ensuite les corps, les vêtements, et même les gants de cuir qui sentaient mauvais. Un parfum s'envole par étapes. Le citron part vite, le bois reste longtemps. Dans le nez, environ 400 types de capteurs composent chaque odeur, comme des touches de piano.",
"i": "Sentir, c'est capter de minuscules morceaux de matière qui flottent dans l'air.",
"v": "En 1882, un parfum français, Fougère Royale, utilise un ingrédient fabriqué en laboratoire. La parfumerie moderne commence à peu près là. Avant d'en acheter un, porte-le quelques heures : l'odeur du soir n'est plus celle du magasin.",
"q": "Pourquoi un parfum change-t-il avec les heures ?",
"r": "Certaines odeurs s'envolent vite et d'autres restent longtemps."
},
{
"t": "La mode, un langage que l'on porte",
"h": "Un matin, Nora arrive avec un chapeau rouge. Le mois suivant, dix voisins ont le leur. Elle change alors pour un bleu. Les habits ont commencé bien avant la mode. Selon une étude des poux de vêtements, ils auraient au moins 83 000 ans, peut-être 170 000. On s'habille pour le froid, la pudeur, mais aussi pour dire qui l'on est. Vers 1858, à Paris, Charles Frederick Worth présente ses modèles sur de vraies femmes. Le couturier devient une signature. Le moteur reste le même : on copie pour appartenir au groupe, puis on change pour se distinguer.",
"i": "La mode avance parce qu'on veut à la fois ressembler aux autres et s'en distinguer.",
"v": "Les chaussures à talons servaient aux cavaliers persans pour tenir dans les étriers. Vers 1600, des hommes nobles d'Europe les adoptent. Louis XIV en portait à talons rouges. Ce qui semble naturel pour un sexe a donc souvent changé de camp.",
"q": "Quelles sont les deux envies opposées qui font bouger la mode ?",
"r": "Ressembler au groupe et s'en distinguer."
},
{
"t": "La fête, un cœur qui bat à plusieurs",
"h": "Une fois l'an, le village sort les tables et s'arrête de travailler. C'est une très vieille habitude. Dans une grotte d'Israël, des chercheurs ont trouvé les restes d'un grand repas funéraire, vieux d'environ 12 000 ans. Au menu : plus de 70 tortues ! Pourquoi fêter ? Pour marquer les saisons, honorer des dieux ou des morts, et partager le surplus. Comment ça marche ? On casse le quotidien : habits, plats, chants, horaires. Tout le monde fait les mêmes gestes au même moment. Le sociologue Émile Durkheim parlait d'une effervescence : chacun se sent porté par plus grand que lui.",
"i": "Une fête coupe le temps ordinaire et refait le lien entre ceux qui la partagent.",
"v": "En Espagne, des chercheurs ont mesuré le cœur de gens marchant sur des braises. Celui de leurs proches, simples spectateurs, suivait un rythme semblable. Pas celui des inconnus. L'étude, publiée en 2011, porte sur très peu de personnes.",
"q": "Que se passe-t-il quand tous font les mêmes gestes ensemble ?",
"r": "Chacun se sent porté par le groupe, et les liens se resserrent."
},
{
"t": "L'amour est ancien, le mariage d'amour l'est moins",
"h": "Tom aime Léa. Autrefois, leurs familles auraient d'abord parlé du champ et du four. En Mésopotamie, il y a près de 4 000 ans, des lois encadrent déjà le mariage. Pourquoi ? Pour unir des familles, transmettre des biens et savoir qui élève les enfants. L'amour existait pourtant. Une étude de 1992 en trouve des signes dans 147 cultures sur 166. Mais il décidait rarement seul. En Europe, l'idée de se marier surtout par amour s'impose peu à peu à partir du XVIIIe siècle. Le mariage fonctionne comme une promesse publique, avec des droits et des devoirs. Ses règles changent selon les pays et les époques.",
"i": "L'amour est un sentiment, le mariage est une règle sociale, et les deux ne se rejoignent pas toujours.",
"v": "En France, le mariage civil date de 1792 et s'ouvre aux couples de même sexe en 2013. Sans contrat, les biens achetés pendant le mariage sont en général communs. Un notaire peut expliquer les autres choix avant le grand jour.",
"q": "Pourquoi les familles organisaient-elles les mariages ?",
"r": "Pour s'unir, transmettre des biens et encadrer l'éducation des enfants."
},
{
"t": "Les Jeux olympiques, une couronne de feuilles",
"h": "Tom et Malik courent jusqu'au moulin. Sans départ commun ni arrivée, impossible de savoir qui gagne. À Olympie, en Grèce, la tradition place les premiers Jeux en 776 avant notre ère. On y court pour honorer Zeus, et pour la gloire de sa cité. Le prix sur place ? Une couronne d'olivier. Ces Jeux disparaissent vers la fin de l'Antiquité. En 1896, Pierre de Coubertin et d'autres les font renaître à Athènes. Le secret du sport tient en peu de choses. On invente un obstacle inutile, on accepte tous la même règle, et le résultat reste inconnu jusqu'au bout.",
"i": "Le sport, c'est une difficulté choisie, rendue passionnante par une règle commune et une fin inconnue.",
"v": "De 1912 à 1948, les Jeux donnaient aussi des médailles de peinture, de musique et de littérature. Quant aux 42,195 km du marathon, ils viennent du parcours de Londres en 1908, qui reliait le château de Windsor au stade.",
"q": "Que gagnait-on à Olympie, sur place ?",
"r": "Une couronne d'olivier."
},
{
"t": "Le cinéma, un mouvement qui n'existe pas",
"h": "Ada dessine un bonhomme au coin de chaque page d'un cahier. Elle fait défiler les pages, et il court ! Le cinéma part de là. Plusieurs inventeurs avancent à la fin du XIXe siècle, dont Le Prince, Edison et son équipe. Le 28 décembre 1895, à Paris, les frères Lumière projettent leurs films devant un public qui paie. Pourquoi ce succès ? Voir ensemble la vie en grand est tout neuf. Sur l'écran, il n'y a pourtant que des photos fixes, 24 par seconde depuis le cinéma parlant. Ton cerveau relie les images trop rapides et fabrique le mouvement.",
"i": "Au cinéma, l'écran montre des images fixes, et ton cerveau invente le mouvement.",
"v": "On raconte que le public a fui devant le train filmé par les Lumière. Aucun témoignage d'époque ne prouve cette panique. Ce soir, coupe le son d'une scène qui fait peur : tu verras combien l'oreille compte.",
"q": "Qui fabrique le mouvement que tu vois ?",
"r": "Ton cerveau, à partir d'images fixes qui défilent vite."
},
{
"t": "Pourquoi le plaisir s'use",
"h": "Le premier croissant de Léa est merveilleux. Le trentième de la semaine, beaucoup moins. En 1954, deux chercheurs, Olds et Milner, laissent des rats stimuler un point de leur cerveau. Certains appuient sur le levier sans arrêt. Pourquoi un tel circuit ? Sans doute pour nous pousser vers ce qui aide à vivre : manger, aimer, apprendre. Mais ce circuit mélange deux choses. La dopamine, un messager du cerveau, sert surtout à vouloir. Aimer dépend en partie d'autres messagers. On peut donc vouloir très fort sans aimer beaucoup. Et le cerveau s'habitue. Ce qui était une fête devient normal, alors il cherche la suivante.",
"i": "Vouloir et aimer sont deux choses différentes, et le cerveau s'habitue à presque tout ce qui se répète.",
"v": "L'habitude n'efface pas tout. Une étude suédoise de 2020 trouve des gagnants du loto encore plus satisfaits de leur vie des années après. Pour garder un petit plaisir vif, espace-le. Si une envie te dépasse, parles-en à un professionnel de santé.",
"q": "À quoi sert surtout la dopamine ?",
"r": "À vouloir quelque chose, plus qu'à l'aimer."
}
]
},
{
"t": "Les récits",
"d": "Les histoires que tout le monde cite.",
"l": [
{
"t": "Gilgamesh, le roi qui ne voulait pas mourir",
"h": "Un soir, au village, un enfant demande à Malik pourquoi on meurt. Cette question a plus de 4 000 ans. En Mésopotamie, des poèmes parlent de Gilgamesh, roi d'Uruk, qui a peut-être vraiment existé. Des scribes les réunissent ensuite en une grande histoire. Le roi est fort et insupportable. Il se fait un ami, Enkidu, et cet ami meurt. Alors il part chercher la vie sans fin. Il trouve une plante qui rend la jeunesse, mais un serpent la lui vole. Il rentre et regarde les murs de sa ville. Le récit marche ainsi : un voyage dehors change quelqu'un dedans.",
"i": "Une des plus vieilles histoires du monde dit déjà que l'on meurt, mais que l'amitié et les œuvres comptent.",
"v": "Le texte grandit encore. En 2011, un musée d'Irak achète une tablette à des trafiquants. Elle contient une vingtaine de lignes nouvelles. Les héros y regrettent d'avoir abattu une forêt. On peut lire cette histoire en français, en un ou deux soirs.",
"q": "Qui vole la plante de jeunesse ?",
"r": "Un serpent."
},
{
"t": "L'Iliade et l'Odyssée, des livres nés sans livre",
"h": "Malik connaît par cœur une chanson de trente couplets. Imagine une chanson de 15 000 vers ! L'Iliade et l'Odyssée ont été chantées avant d'être écrites, sans doute vers les VIIIe et VIIe siècles avant notre ère. On les attribue à Homère, mais personne ne sait s'il a existé. Pourquoi les chanter ? Pour garder la gloire des héros et distraire l'assemblée. La première raconte une colère pendant la guerre de Troie, l'autre un long retour chez soi. Le chanteur gardait en tête des morceaux tout prêts, comme « Achille aux pieds légers ». Il les assemblait en chantant, un peu comme des briques.",
"i": "Les récits d'Homère viennent de chanteurs qui recomposaient l'histoire avec des formules toutes prêtes.",
"v": "L'Iliade ne raconte ni le cheval de Troie ni la mort d'Achille touché au talon. Le cheval apparaît dans l'Odyssée, et la flèche au talon vient de textes plus tardifs. Voilà une belle question à poser ce soir à table.",
"q": "À quoi servaient les formules toutes prêtes ?",
"r": "À aider le chanteur à composer de longs récits de mémoire."
},
{
"t": "Les mythes grecs, une histoire et mille versions",
"h": "Pourquoi l'hiver revient-il ? Dans le village, Ada parlerait de la Terre qui penche. Les Grecs racontaient l'enlèvement de Perséphone. Sa mère, Déméter, déesse des moissons, pleure, et plus rien ne pousse. Quand sa fille remonte des Enfers, le printemps revient avec elle. Ces récits sont très anciens, et l'on ignore leur début. Vers 700 avant notre ère, Hésiode en met beaucoup par écrit. Ils expliquent le monde, accompagnent les cultes et font réfléchir. Aucun livre unique ne fixait la bonne version. Chaque ville, chaque poète changeait un détail. Le mécanisme est simple : une grande question reçoit un visage, un nom et une dispute.",
"i": "Un mythe donne un visage à une grande question, et chacun peut le raconter autrement.",
"v": "La « boîte » de Pandore était une grande jarre dans le texte grec. L'erreur vient probablement d'Érasme, au XVIe siècle. Les mythes se cachent aussi dans tes mots : « panique » vient du dieu Pan, « écho » d'une nymphe.",
"q": "Pourquoi existe-t-il plusieurs versions d'un mythe grec ?",
"r": "Aucun livre unique ne fixait la version, et chaque poète pouvait la changer."
},
{
"t": "Les grandes religions, des récits qui font vivre ensemble",
"h": "À la table de Nora, cinq voisins expliquent leur religion. L'hindouisme n'a pas de fondateur unique, et ses plus vieux textes ont environ 3 000 ans ou plus. Le judaïsme raconte l'alliance d'un peuple avec un Dieu unique. Le bouddhisme part de l'enseignement du Bouddha, il y a environ 2 500 ans. Le christianisme naît au Ier siècle autour de Jésus. L'islam naît au VIIe siècle avec le Coran et son prophète, Muhammad, ou Mahomet. Pourquoi croire ? Chacun répond à sa façon : le sens, la mort, le bien. Des textes, des gestes et une communauté font vivre cette foi. D'autres voisins ne croient pas.",
"i": "Une religion relie des récits, des gestes et une communauté autour de questions que chacun se pose.",
"v": "En 2020, selon le centre Pew, on comptait environ 2,3 milliards de chrétiens, 2 milliards de musulmans et 1,2 milliard d'hindous. Près d'une personne sur quatre ne se rattachait à aucune religion. L'histoire date les textes. Elle ne tranche pas la foi.",
"q": "Qu'est-ce qui fait vivre une religion au quotidien ?",
"r": "Des textes, des gestes et une communauté."
},
{
"t": "Les Mille et Une Nuits, ou la suite demain",
"h": "Léa raconte une histoire et s'arrête au meilleur moment : « La suite demain ! » Personne ne dort. Shéhérazade fait de même pour sauver sa vie. Son roi tue chaque épouse au matin. Alors elle laisse chaque nuit un récit ouvert. Le recueil n'a pas un auteur, mais des générations de conteurs, de l'Inde et de la Perse au monde arabe. Son plus vieux fragment connu date du IXe siècle. Pourquoi ce succès ? Il amuse les marchands et les cafés. Il montre aussi qu'un récit peut calmer un tyran. Le mécanisme est une boîte dans une boîte : une histoire en contient une autre.",
"i": "Une histoire interrompue au bon moment donne envie de revenir.",
"v": "Aladin ne vient d'aucun manuscrit arabe ancien connu. Un jeune Syrien d'Alep, Hanna Diyab, l'a raconté à Paris en 1709 au traducteur Antoine Galland. Et le conte se passe en Chine ! Tes séries utilisent toujours l'arrêt de Shéhérazade.",
"q": "Pourquoi Shéhérazade ne finit-elle pas son histoire le soir ?",
"r": "Pour que le roi la laisse en vie afin d'entendre la suite."
},
{
"t": "Shakespeare, le voleur génial",
"h": "Ada bricole une machine neuve avec de vieilles pièces. William Shakespeare travaille de la même façon, à Londres, autour de l'an 1600. Il est acteur, auteur et copropriétaire de sa troupe. Il faut remplir la salle, face à un public qui mange, boit et commente. Alors il reprend des histoires connues. Roméo et Juliette existaient avant lui. Sa force est ailleurs. Il nous fait entendre la pensée d'un personnage qui hésite. Ses méchants ont des raisons, ses héros ont des défauts. Un roi parle, puis un fossoyeur plaisante. On ne sait plus tout à fait qui juger, et l'on reste.",
"i": "Shakespeare a peu inventé ses intrigues, mais il a rendu ses personnages aussi compliqués que nous.",
"v": "La moitié de ses pièces environ, dont Macbeth, ont été imprimées pour la première fois en 1623, sept ans après sa mort. Deux amis acteurs les ont réunies. À l'époque, de jeunes garçons jouaient Juliette. Choisis une pièce filmée avant de lire le texte.",
"q": "Qu'apporte Shakespeare à des histoires déjà connues ?",
"r": "Des personnages qui pensent, hésitent et ont des défauts."
},
{
"t": "Les contes, des histoires polies comme des galets",
"h": "Au coin du feu, la grand-mère de Tom raconte Cendrillon. Elle croit l'histoire française. Pourtant, vers 850, un auteur chinois écrit déjà celle de Ye Xian. Une belle-mère méchante, un poisson magique, une chaussure perdue : tout y est presque. D'où viennent les contes ? De la voix, et nul ne sait dater leur début. Une étude de 2016 en fait remonter un à 6 000 ans, mais cet âge est discuté. On conte pour occuper la veillée et prévenir des dangers. Chaque conteur oublie l'inutile et garde le fort. Trois frères, trois essais, une formule : cela se retient sans effort.",
"i": "Un conte passé par mille bouches ne garde que ce qui se retient.",
"v": "Chez Perrault, en 1697, le loup mange le Petit Chaperon rouge et l'histoire s'arrête là. Chez les frères Grimm, un chasseur la sauve. Ils ont aussi changé la mère cruelle de Blanche-Neige en belle-mère. Un conte dit donc son époque.",
"q": "Pourquoi les contes répètent-ils souvent les choses trois fois ?",
"r": "Parce que cela aide à les retenir."
},
{
"t": "Le roman policier, une histoire racontée à l'envers",
"h": "Un pain a disparu chez Léa. Malik regarde les miettes et remonte jusqu'au voleur. Le roman policier en a fait un art. On le fait souvent naître en 1841, quand l'Américain Edgar Poe invente Dupin, un enquêteur qui raisonne. Des récits d'enquête existaient avant, en Chine et dans les Mille et Une Nuits. Pourquoi ce succès au XIXe siècle ? Les villes grandissent, on y croise des inconnus, et les journaux racontent les crimes. Le livre tient deux histoires. La première, le crime, est cachée. La seconde, l'enquête, la reconstruit. L'auteur honnête montre tous les indices, mais il attire ton regard ailleurs.",
"i": "Un bon policier te montre la vérité dès le début, tout en te faisant regarder à côté.",
"v": "Lassé de Sherlock Holmes, Conan Doyle le fait mourir en 1893. Des lecteurs protestent, et le détective finit par revenir. On dit que des Londoniens portèrent un brassard noir, mais aucune preuve sérieuse ne le montre. Relis un policier : les indices sautent aux yeux.",
"q": "Quelles sont les deux histoires d'un roman policier ?",
"r": "Celle du crime, cachée, et celle de l'enquête, qui la reconstruit."
},
{
"t": "Super-héros et mangas, des héros en cases",
"h": "Un enfant du village noue une nappe autour de son cou et se croit invincible. Aux États-Unis, en 1938, deux jeunes auteurs, Siegel et Shuster, publient Superman. Ils avaient cédé leurs droits pour 130 dollars ! Le pays sort mal d'une grande crise et rêve d'un protecteur. Au Japon, le mot manga est plus ancien. Le récit moderne s'envole après la guerre, avec Osamu Tezuka. En 1947, il découpe ses pages comme un film. Et le mécanisme ? Entre deux cases, il y a un vide. Un poing levé, puis un mur cassé : c'est toi qui imagines le coup.",
"i": "Dans une bande dessinée, l'action se passe aussi dans le vide entre deux cases.",
"v": "Fin 1940, Captain America frappe Hitler en couverture, près d'un an avant l'entrée en guerre des États-Unis. Ses auteurs reçoivent des menaces. Pour lire un manga, commence souvent par ce que tu crois être la fin : il se lit de droite à gauche.",
"q": "Que fait le lecteur entre deux cases ?",
"r": "Il imagine l'action qui n'est pas dessinée."
},
{
"t": "Bâtir une bonne histoire : « donc » et « mais »",
"h": "Tom raconte sa journée : « J'ai semé, et puis il a plu, et puis j'ai mangé. » On bâille. Il y a plus de 2 300 ans, le Grec Aristote cherche pourquoi certaines pièces nous tiennent. Sa réponse reste solide. Les événements doivent naître les uns des autres, pas seulement se suivre. Remplace « et puis » par « donc » ou « mais ». Enkidu meurt, donc Gilgamesh part. Il trouve la plante, mais un serpent la vole. Ton cerveau adore chercher les causes. Chaque « mais » ouvre une question, chaque « donc » y répond et en prépare une autre. Alors on veut la suite.",
"i": "Une bonne histoire avance par « donc » et par « mais », pas par « et puis ».",
"v": "L'écrivain E. M. Forster donnait cet exemple : « Le roi mourut, puis la reine mourut de chagrin. » Deux mots, et deux faits deviennent une intrigue. Raconte ta journée ce soir en bannissant « et puis ». Attention : une belle suite de causes peut être fausse.",
"q": "Par quels mots remplacer « et puis » ?",
"r": "Par « donc » et par « mais »."
}
]
}
];
const CITATIONS=[
{
"c": "Une vie sans examen ne vaut pas la peine d'être vécue.",
"a": "Socrate",
"s": "vraie",
"p": "Platon, Apologie de Socrate, 38a, IVe siècle av. J.-C. Traduction. Socrate n'a rien écrit : c'est Platon qui rapporte son procès.",
"e": "Imagine Léa qui cuit son pain sans jamais le goûter. Elle travaille, mais ne sait pas s'il est bon. Socrate dit la même chose de la vie. Il faut parfois s'arrêter et se demander : pourquoi est-ce que je fais ça ?",
"f": "Ce soir, écris une chose que tu fais par habitude, puis demande-toi si elle te rend service.",
"u": "https://wikiwand.com/en/articles/The_unexamined_life_is_not_worth_living"
},
{
"c": "Je sais que je ne sais rien.",
"a": "Socrate",
"s": "douteuse",
"p": "Résumé, pas une phrase exacte de Platon. Le passage le plus proche est Apologie, 21d : ce que je ne sais pas, je ne crois pas non plus le savoir.",
"e": "Tom croit connaître tout le village. Ada, elle, dessine une carte et laisse des zones blanches. Qui se perdra le moins ? Ada, car elle voit ses trous. Socrate ne se dit pas ignorant de tout. Il refuse seulement de faire semblant de savoir.",
"f": "Une fois par jour, dis « je ne sais pas » à voix haute, puis cherche la réponse.",
"u": "https://en.wikipedia.org/wiki/I_know_that_I_know_nothing"
},
{
"c": "Le secret du changement, c'est de concentrer ton énergie non pas à lutter contre l'ancien, mais à construire le nouveau.",
"a": "Socrate",
"s": "fausse",
"p": "Dan Millman, Way of the Peaceful Warrior, 1980. La phrase est dite par un personnage moderne surnommé Socrate, pas par le philosophe grec. Traduction.",
"e": "Un vieux sentier est plein de boue. Tu peux te battre contre la boue chaque matin. Tu peux aussi tracer un nouveau chemin à côté. À force d'y marcher, l'ancien se couvre d'herbe. L'idée est utile, même si le nom est faux.",
"f": "Choisis une habitude qui te gêne et décide par quoi la remplacer, au même moment de la journée.",
"u": "https://quoteinvestigator.com/2013/05/28/socrates-energy/"
},
{
"c": "Tous les hommes ont un désir naturel de savoir.",
"a": "Aristote",
"s": "vraie",
"p": "Première phrase de la Métaphysique, livre I (Alpha), 980a, IVe siècle av. J.-C. Traduction française de Victor Cousin.",
"e": "Regarde un petit enfant du village : il ouvre les boîtes, touche tout, demande pourquoi. Personne ne le paie pour ça. Aristote dit que cette envie est en chacun de nous. Elle peut s'endormir, comme un feu sous la cendre. Il suffit de souffler dessus.",
"f": "Note trois questions que tu te poses cette semaine et cherche la réponse à une seule.",
"u": "https://fr.wikisource.org/wiki/M%C3%A9taphysique_-_Livre_I_(Cousin)"
},
{
"c": "Nous sommes ce que nous faisons de façon répétée. L'excellence n'est donc pas un acte, mais une habitude.",
"a": "Aristote",
"s": "fausse",
"p": "Will Durant, The Story of Philosophy, 1926. Durant résume avec ses mots l'Éthique à Nicomaque d'Aristote. Traduction.",
"e": "Une seule fournée réussie ne fait pas de Léa une bonne boulangère. Ce sont ses centaines de matins au four qui comptent. L'idée est bien proche d'Aristote. Mais la phrase est de Durant, un auteur américain qui l'expliquait plus de deux mille ans après.",
"f": "Fais dix minutes du même apprentissage chaque jour, à heure fixe, et coche une case après chaque séance.",
"u": "https://checkyourfact.com/2019/06/26/fact-check-aristotle-excellence-habit-repeatedly-do/"
},
{
"c": "Savoir que l'on sait ce que l'on sait, et savoir que l'on ne sait pas ce que l'on ne sait pas : voilà le savoir.",
"a": "Confucius",
"s": "vraie",
"p": "Entretiens (Lunyu), II, 17. Paroles réunies par ses disciples, après sa mort. Traduction.",
"e": "Range tes connaissances dans deux paniers. Dans le premier, ce que tu sais vraiment. Dans le second, ce que tu crois ou devines. L'ignorant mélange les paniers. Le sage les garde séparés. Il sait alors où il peut marcher et où il doit vérifier.",
"f": "Avant de donner un avis, précise si tu le sais, si tu le crois ou si tu l'as juste entendu.",
"u": "https://en.wikiquote.org/wiki/The_Analects"
},
{
"c": "Connais l'ennemi et connais-toi toi-même : en cent batailles, tu ne seras jamais en danger.",
"a": "Sun Tzu",
"s": "vraie",
"p": "L'Art de la guerre, chapitre 3, texte chinois ancien (vers le Ve siècle av. J.-C., date discutée). Traduction.",
"e": "Avant un match, tu regardes l'équipe d'en face. Mais regardes-tu aussi tes propres points faibles ? Sun Tzu demande les deux. Connaître un seul côté, c'est jouer avec un œil fermé. Cela vaut aussi pour un entretien, un examen ou une négociation.",
"f": "Avant ton prochain rendez-vous important, écris deux forces, deux faiblesses et deux attentes de l'autre personne.",
"u": "https://standardebooks.org/ebooks/sun-tzu/the-art-of-war/lionel-giles/text/chapter-3"
},
{
"c": "Un voyage de mille lieues commence sous tes pieds.",
"a": "Lao Tseu",
"s": "vraie",
"p": "Tao Te King, chapitre 64, texte chinois ancien attribué à Lao Tseu. Son existence et la date du livre sont discutées. Traduction ; la version « commence par un pas » est plus libre.",
"e": "Vu du village, le sommet de la montagne fait peur. Mais personne ne saute jusqu'au sommet. On pose un pied, puis l'autre. Même le plus grand arbre a commencé par une petite pousse. Un grand projet se commence toujours là où tu es.",
"f": "Prends ton plus gros projet et fais aujourd'hui une première action de cinq minutes.",
"u": "https://fr.wikisource.org/wiki/Tao_Te_King_(Stanislas_Julien)/Chapitre_64"
},
{
"c": "Ce qui trouble les hommes, ce ne sont pas les choses, mais leurs opinions sur les choses.",
"a": "Épictète",
"s": "vraie",
"p": "Manuel, chapitre V, notes prises par son élève Arrien, IIe siècle apr. J.-C. Traduction.",
"e": "Il pleut sur le village. Tom sourit, car ses champs ont soif. Léa râle, car son marché tombe à l'eau. C'est pourtant la même pluie. Ce qui change, c'est l'histoire que chacun se raconte. Et cette histoire, tu peux parfois la corriger.",
"f": "Quand quelque chose t'énerve, écris d'un côté le fait, de l'autre ce que tu en penses.",
"u": "https://fr.wikisource.org/wiki/Manuel_d%E2%80%99%C3%89pict%C3%A8te_(trad._Guyau)/Manuel"
},
{
"c": "Ce qui te barrait la route t'aide à avancer sur la route.",
"a": "Marc Aurèle",
"s": "vraie",
"p": "Pensées pour moi-même, livre V, 20, IIe siècle apr. J.-C. Traduction abrégée. La formule « l'obstacle devient le chemin » vient de versions modernes plus libres.",
"e": "Un arbre tombe sur le chemin de Tom. Il peut pester toute la journée. Il peut aussi en faire du bois de chauffage. L'empereur Marc Aurèle s'écrivait ce conseil à lui-même. L'obstacle bloque ton plan, mais il peut t'apprendre la patience ou une autre voie.",
"f": "Prends un problème actuel et trouve une chose précise qu'il t'oblige à apprendre.",
"u": "https://lexundria.com/m_aur_med/5.20/lg"
},
{
"c": "Les vaincus veulent toujours imiter le vainqueur.",
"a": "Ibn Khaldoun",
"s": "vraie",
"p": "Muqaddima (Prolégomènes), chapitre 2, section 22, 1377. Traduction abrégée du titre de la section.",
"e": "Une équipe gagne le tournoi. Le lendemain, tous les enfants du village portent ses chaussures. Pourtant, ce ne sont pas les chaussures qui ont gagné. L'historien Ibn Khaldoun avait vu ce piège chez les peuples. On copie l'apparence du plus fort, pas les vraies causes de sa force.",
"f": "Quand tu admires quelqu'un, cherche ses habitudes de travail avant de copier son style.",
"u": "https://islamicdiscourse.substack.com/p/--ea0"
},
{
"c": "Plutôt la tête bien faite que bien pleine.",
"a": "Michel de Montaigne",
"s": "vraie",
"p": "Essais, livre I, chapitre 26, « De l'institution des enfants », 1580. Orthographe modernisée. Montaigne parle du maître à choisir pour l'enfant.",
"e": "Imagine deux cuisines. Dans l'une, les placards débordent, mais personne ne sait cuisiner. Dans l'autre, il y a peu d'ingrédients et un bon cuisinier. Montaigne préfère la seconde. Savoir réfléchir vaut mieux qu'empiler des informations. Il ne dit pas pour autant que les connaissances sont inutiles.",
"f": "Après une lecture, ferme la page et explique l'idée avec tes mots et un exemple à toi.",
"u": "https://fr.wikisource.org/wiki/Essais/Livre_I/Chapitre_26"
},
{
"c": "Je pense, donc je suis.",
"a": "René Descartes",
"s": "vraie",
"p": "Discours de la méthode, quatrième partie, 1637. Texte écrit directement en français.",
"e": "Descartes fait comme s'il vidait un panier de pommes pour jeter les pourries. Il doute de tout : ses sens, ses souvenirs, le monde. Une seule pomme reste intacte. Pour douter, il faut penser. Et pour penser, il faut bien exister.",
"f": "Choisis une chose que tu crois sûre et demande-toi : quelle preuve me resterait-il si je doutais ?",
"u": "https://fr.wikisource.org/wiki/Discours_de_la_m%C3%A9thode_(%C3%A9d._Cousin)/Quatri%C3%A8me_partie"
},
{
"c": "Tout le malheur des hommes vient d'une seule chose, qui est de ne savoir pas demeurer en repos dans une chambre.",
"a": "Blaise Pascal",
"s": "vraie",
"p": "Pensées, passage sur le divertissement, publié en 1670 après sa mort. Les mots varient un peu selon les éditions.",
"e": "Sam le banquier s'assoit cinq minutes sans rien faire. Vite, il cherche du bruit, un jeu, une dispute. Le silence le gêne, car ses soucis remontent comme des bulles. Pascal pense que nous courons souvent pour ne pas nous entendre penser.",
"f": "Reste assis dix minutes sans écran ni musique, puis note la première pensée qui revient.",
"u": "https://fr.wikisource.org/wiki/Pens%C3%A9es_(Pascal)/2e_%C3%A9d._Desprez/XXVI"
},
{
"c": "Si j'ai vu plus loin, c'est en me tenant sur les épaules de géants.",
"a": "Isaac Newton",
"s": "vraie",
"p": "Lettre à Robert Hooke, 5 février 1675 (1676 dans notre calendrier). Traduction. L'image est plus ancienne : elle est attribuée à Bernard de Chartres, au XIIe siècle.",
"e": "Un enfant sur les épaules de son père voit au-dessus de la foule. Il n'est pas plus grand que lui. Il profite de sa hauteur. En science, c'est pareil. Chaque découverte s'appuie sur le travail de ceux qui sont venus avant.",
"f": "Pour ton projet, trouve une personne qui a déjà réussi et étudie comment elle a commencé.",
"u": "https://digitallibrary.hsp.org/Detail/objects/9792"
},
{
"c": "Il faut cultiver notre jardin.",
"a": "Voltaire",
"s": "vraie",
"p": "Candide ou l'Optimisme, chapitre 30, 1759. C'est la dernière réplique du conte, dite par le personnage de Candide.",
"e": "Au café du village, on discute des heures pour savoir si le monde est bon. Pendant ce temps, les tomates sèchent. Candide a vu guerres et malheurs. Il conclut qu'il faut agir là où l'on peut vraiment changer quelque chose.",
"f": "Remplace une demi-heure de débats en ligne par une tâche utile chez toi ou autour de toi.",
"u": "https://www.gutenberg.org/cache/epub/4650/pg4650-images.html"
},
{
"c": "Je ne suis pas d'accord avec ce que vous dites, mais je me battrai jusqu'à la mort pour que vous ayez le droit de le dire.",
"a": "Voltaire",
"s": "fausse",
"p": "Evelyn Beatrice Hall, The Friends of Voltaire, 1906, sous le nom de S. G. Tallentyre. Elle résumait l'attitude de Voltaire. Traduction.",
"e": "À la réunion du village, Tom dit une chose qui te déplaît. Tu peux lui répondre, sans lui couper le micro. Voilà l'idée. Une autrice l'a écrite pour résumer Voltaire. Des lecteurs ont ensuite pris son résumé pour une vraie citation.",
"f": "Dans ta prochaine dispute, redis d'abord l'avis de l'autre correctement, puis donne le tien.",
"u": "https://quoteinvestigator.com/2015/06/01/defend-say/?amp=1"
},
{
"c": "Aie le courage de te servir de ton propre entendement !",
"a": "Emmanuel Kant",
"s": "vraie",
"p": "Réponse à la question : qu'est-ce que les Lumières ?, 1784. Traduction. Kant y reprend la devise latine Sapere aude, « ose savoir », du poète Horace.",
"e": "L'entendement, c'est ta capacité à comprendre. Imagine un vélo avec des petites roues. C'est rassurant, mais un jour il faut les retirer. Kant dit que laisser toujours les autres penser pour nous est confortable. Grandir, c'est accepter de pédaler seul, même en tremblant.",
"f": "Avant de lire les avis sur un sujet, écris le tien en trois phrases.",
"u": "https://fr.wikisource.org/wiki/Qu%E2%80%99est-ce_que_les_Lumi%C3%A8res_%3F"
},
{
"c": "Je ne souhaite pas que les femmes aient du pouvoir sur les hommes, mais sur elles-mêmes.",
"a": "Mary Wollstonecraft",
"s": "vraie",
"p": "Défense des droits de la femme (A Vindication of the Rights of Woman), chapitre 4, 1792. Traduction ; le texte anglais dit « elles » au lieu de « les femmes ».",
"e": "Dans une maison, une seule personne garde la clé. Les autres demandent la permission pour sortir. Wollstonecraft ne veut pas voler la clé pour enfermer à son tour. Elle demande que chaque femme ait la sienne. Pour elle, cela passe surtout par l'instruction.",
"f": "Repère une décision que tu laisses toujours aux autres et prends-la toi-même cette semaine.",
"u": "https://en.wikiquote.org/wiki/Mary_Wollstonecraft"
},
{
"c": "La machine analytique n'a pas la prétention de créer quoi que ce soit. Elle peut faire tout ce que nous savons lui ordonner de faire.",
"a": "Ada Lovelace",
"s": "vraie",
"p": "Notes sur la machine analytique de Charles Babbage, note G, 1843. Traduction. Cette machine à calculer n'a jamais été terminée.",
"e": "Une machine à pain suit la recette que tu lui donnes. Si la recette est mauvaise, le pain sera raté. Ada Lovelace voyait ainsi l'ancêtre de l'ordinateur. Plus tard, le savant Alan Turing a contesté cette idée. Le débat continue avec l'intelligence artificielle.",
"f": "Quand tu utilises un outil numérique, écris une consigne précise, puis vérifie toi-même le résultat.",
"u": "https://blogs.bodleian.ox.ac.uk/adalovelace/2018/07/26/ada-lovelace-and-the-analytical-engine/"
},
{
"c": "Dans les champs de l'observation, le hasard ne favorise que les esprits préparés.",
"a": "Louis Pasteur",
"s": "vraie",
"p": "Discours prononcé à Douai le 7 décembre 1854, pour l'installation de la faculté des sciences de Lille.",
"e": "Deux promeneurs passent devant le même champignon rare. Un seul le remarque, car il a étudié les champignons. La chance a frappé deux fois, mais un seul a ouvert. Pasteur parle de science. Apprendre, c'est donc installer plus de portes où la chance peut frapper.",
"f": "Garde un carnet sur toi et note chaque jour un détail étonnant de ton travail.",
"u": "https://fr.wikisource.org/wiki/Discours_prononc%C3%A9_%C3%A0_Douai_le_7_d%C3%A9cembre_1854_%C3%A0_l'occasion_de_l'installation_solennelle_de_la_facult%C3%A9_des_lettres_de_Douai_et_de_la_facult%C3%A9_des_sciences_de_Lille"
},
{
"c": "S'il n'y a pas de lutte, il n'y a pas de progrès.",
"a": "Frederick Douglass",
"s": "vraie",
"p": "Discours sur l'émancipation des Antilles britanniques, Canandaigua (État de New York), 3 août 1857. Traduction.",
"e": "Une graine doit pousser la terre pour voir le soleil. Sans effort, elle reste dans le noir. Douglass avait été esclave, puis s'était enfui. Il parlait de la liberté : ceux qui dominent cèdent rarement leur place sans qu'on la leur réclame.",
"f": "Choisis une injustice ou un blocage près de toi et fais une demande claire, par écrit.",
"u": "https://en.wikisource.org/wiki/West_India_Emancipation"
},
{
"c": "L'ignorance donne plus souvent confiance que le savoir.",
"a": "Charles Darwin",
"s": "vraie",
"p": "La Filiation de l'homme (The Descent of Man), introduction, 1871. Traduction.",
"e": "Celui qui a vu un étang croit connaître l'eau. Celui qui a navigué en mer sait combien elle est profonde. Darwin répondait à des gens très sûrs d'eux. Ils affirmaient que l'origine de l'homme resterait toujours inconnue. Une voix assurée n'est donc pas une preuve.",
"f": "Quand quelqu'un paraît très sûr de lui, demande-lui calmement : comment le sais-tu ?",
"u": "https://gutenberg.org/files/2300/2300-h/2300-h.htm"
},
{
"c": "Ce n'est pas la plus forte des espèces qui survit, ni la plus intelligente, mais celle qui s'adapte le mieux au changement.",
"a": "Charles Darwin",
"s": "fausse",
"p": "Leon C. Megginson, professeur de gestion américain, discours de 1963. Il résumait Darwin à sa façon. Traduction.",
"e": "La rivière change de lit. Le moulin le plus solide reste à sec, tandis qu'une petite barque suit l'eau. L'image parle bien, mais Darwin n'a pas écrit cette phrase. Elle simplifie aussi sa théorie : un animal ne choisit pas de s'adapter.",
"f": "Cite un changement dans ton métier et apprends un seul geste nouveau pour y répondre.",
"u": "https://quoteinvestigator.com/2014/05/04/adapt/"
},
{
"c": "Dans la vie, rien n'est à craindre, tout est à comprendre.",
"a": "Marie Curie",
"s": "douteuse",
"p": "Aucun texte original connu. La phrase circule dans des livres parus après sa mort en 1934, sans référence précise.",
"e": "La nuit, une ombre bouge dans ta chambre. Tu allumes : c'est un manteau. La peur fond quand la lumière arrive. L'idée est belle, mais prudence. Comprendre un danger ne le supprime pas. Marie Curie a elle-même beaucoup souffert des rayons qu'elle étudiait.",
"f": "Prends une chose qui t'inquiète et lis une source sérieuse dessus pendant quinze minutes.",
"u": "https://graciousquotes.com/quotes-with-sources/marie-curie/"
},
{
"c": "Si vous voulez trouver les secrets de l'univers, pensez en termes d'énergie, de fréquence et de vibration.",
"a": "Nikola Tesla",
"s": "douteuse",
"p": "Aucune source connue dans ses textes. Un certain Ralph Bergstresser la lui aurait attribuée, sans document pour le prouver.",
"e": "Une fréquence, c'est le nombre de fois où un mouvement se répète chaque seconde. Pense à une corde de guitare. Les physiciens utilisent vraiment ces mots. Mais la phrase sert souvent à vendre du mystère. Un mot savant sans mesure, c'est une étiquette sur un bocal vide.",
"f": "Quand une vidéo parle de « vibrations », demande : qu'est-ce qui vibre, et comment l'a-t-on mesuré ?",
"u": "https://www.todayinsci.com/T/Tesla_Nikola/TeslaNikola-Quotations.htm"
},
{
"c": "Peu importe qu'on m'ait volé une idée. Ce qui m'ennuie, c'est qu'ils n'en aient aucune à eux.",
"a": "Nikola Tesla",
"s": "douteuse",
"p": "Aucune source connue. Elle circule partout sur internet, sans livre, lettre, entretien ni date.",
"e": "Un voisin copie le gâteau de Léa. Demain, elle en inventera un autre. Le voisin, lui, attendra. La vraie richesse est la source, pas le verre d'eau. L'image est jolie, mais rien ne montre que Tesla l'ait dite. Protéger son travail reste utile.",
"f": "Écris dix idées en dix minutes, même mauvaises, pour entraîner ta propre source.",
"u": "https://teslainfo.org/quote-checker/"
},
{
"c": "L'imagination est plus importante que le savoir.",
"a": "Albert Einstein",
"s": "vraie",
"p": "Entretien avec George Sylvester Viereck, The Saturday Evening Post, 26 octobre 1929. Traduction.",
"e": "Le savoir ressemble à la carte du village : elle montre les chemins déjà tracés. L'imagination demande ce qu'il y a derrière la colline. Einstein avait besoin des deux. Il voulait dire que le savoir a des limites, alors que l'imagination peut les dépasser.",
"f": "Prends un problème courant et invente cinq solutions absurdes, puis garde la moins folle.",
"u": "https://quoteinvestigator.com/2013/01/01/einstein-imagination/"
},
{
"c": "La folie, c'est de faire toujours la même chose et de s'attendre à un résultat différent.",
"a": "Albert Einstein",
"s": "fausse",
"p": "Origine réelle : des groupes d'entraide contre les dépendances, aux États-Unis, vers 1981. Einstein est mort en 1955. Traduction.",
"e": "Tu pousses une porte marquée « tirez ». Pousser plus fort ne servira à rien. Il faut changer de geste. Le conseil est utile, mais ce n'est pas une définition médicale. Et parfois, répéter est justement la bonne méthode, comme pour apprendre le piano.",
"f": "Repère une méthode qui échoue depuis un mois et change un seul détail cette semaine.",
"u": "https://quoteinvestigator.com/2017/03/23/same/"
},
{
"c": "Soyez le changement que vous voulez voir dans le monde.",
"a": "Gandhi",
"s": "fausse",
"p": "La trace la plus proche est un texte d'Arleen Lorrance, enseignante américaine, publié en 1974. En 1913, Gandhi avait écrit une idée voisine, avec d'autres mots. Traduction.",
"e": "Nora veut un village propre, mais elle jette ses papiers par terre. Qui va la suivre ? L'exemple parle plus fort que le discours. C'est l'idée de la phrase. Gandhi pensait aussi à l'action collective : changer soi-même ne remplace pas agir ensemble.",
"f": "Choisis un reproche que tu fais souvent aux autres et applique-le d'abord à toi pendant sept jours.",
"u": "https://quoteinvestigator.com/2017/10/23/be-change/"
},
{
"c": "La science et la vie quotidienne ne peuvent pas et ne doivent pas être séparées.",
"a": "Rosalind Franklin",
"s": "vraie",
"p": "Lettre à son père Ellis Franklin, été 1940, reproduite dans la biographie de Brenda Maddox. Traduction.",
"e": "Léa voit sa pâte gonfler : c'est de la chimie. Tom regarde le ciel avant de semer : c'est de l'observation. La science n'habite pas seulement les laboratoires. Rosalind Franklin l'expliquait à son père. Plus tard, ses images ont aidé à comprendre l'ADN.",
"f": "Prends un geste du quotidien, comme cuire un œuf, et cherche pourquoi il fonctionne.",
"u": "https://quoteinvestigator.com/2021/09/12/science-everyday/"
},
{
"c": "On ne naît pas femme : on le devient.",
"a": "Simone de Beauvoir",
"s": "vraie",
"p": "Le Deuxième Sexe, tome II, Gallimard, 1949. Texte original en français.",
"e": "Deux bébés du village reçoivent des cadeaux différents : une poupée pour l'une, un tracteur pour l'autre. On leur parle aussi autrement. Peu à peu, chacun apprend un rôle, comme au théâtre. Pour Beauvoir, être femme est donc aussi un rôle appris, pas seulement un corps.",
"f": "Repère un « c'est fait pour les filles » ou « pour les garçons » et demande d'où vient cette règle.",
"u": "https://fr.wikipedia.org/wiki/Le_Deuxi%C3%A8me_Sexe"
},
{
"c": "La plus grande part du mal est faite par des gens qui ne se sont jamais décidés à être bons ou mauvais.",
"a": "Hannah Arendt",
"s": "vraie",
"p": "La Vie de l'esprit, première partie « La pensée », publiée après sa mort, 1977-1978. Traduction ; la phrase anglaise varie un peu selon les sources.",
"e": "Une barque dérive vers un nageur. Personne à bord ne veut lui faire mal. Mais personne ne prend la rame. Arendt pense que le mal vient souvent de là. Des gens ordinaires suivent le courant, sans s'arrêter pour penser à ce qu'ils font.",
"f": "Avant d'obéir ou de partager un message, demande-toi : qui pourrait en souffrir ?",
"u": "https://www.wikiwand.com/en/quotes/Hannah_Arendt"
},
{
"c": "Chaque fois qu'un vieillard meurt, c'est une bibliothèque qui a brûlé.",
"a": "Amadou Hampâté Bâ",
"s": "vraie",
"p": "Intervention à l'UNESCO, au Conseil exécutif, en 1962. Certaines sources disent 1960. Plusieurs versions existent, dont celle de 1966 : « une bibliothèque inexploitée qui brûle ».",
"e": "Dans le village, le grand-père connaît les plantes, les chansons et les vieilles histoires. Rien n'est écrit. S'il part sans raconter, tout disparaît avec lui. L'écrivain malien défendait ainsi les savoirs transmis par la parole. Un livre peut aussi avoir des rides.",
"f": "Appelle une personne âgée, pose-lui trois questions sur sa jeunesse et note ses réponses.",
"u": "https://www.seneplus.com/node/174622"
},
{
"c": "J'ai appris que le courage n'est pas l'absence de peur, mais la capacité de la vaincre.",
"a": "Nelson Mandela",
"s": "vraie",
"p": "Un long chemin vers la liberté (Long Walk to Freedom), autobiographie, 1994. Traduction.",
"e": "Deux pompiers entrent dans une maison en feu. Le premier ne sent aucun danger. Le second tremble, mais il avance. Pour Mandela, le courageux est le second. La peur est comme un passager dans ta voiture. Elle peut parler, mais elle ne tient pas le volant.",
"f": "Fais une petite chose qui te fait peur, comme passer un appel que tu repousses.",
"u": "https://en.wikiquote.org/wiki/Nelson_Mandela"
},
{
"c": "Notre peur la plus profonde n'est pas d'être incapables. C'est d'être puissants au-delà de toute mesure.",
"a": "Nelson Mandela",
"s": "fausse",
"p": "Marianne Williamson, A Return to Love, chapitre 7, 1992. Souvent attribuée à tort à un discours de Mandela en 1994. Traduction.",
"e": "Un oiseau a grandi en cage. Un matin, la porte est ouverte, mais il reste dedans. L'espace lui fait plus peur que les barreaux. C'est l'idée de l'autrice américaine Marianne Williamson. Réussir peut effrayer, car il faut alors oser prendre sa place.",
"f": "Écris une chose que tu sais bien faire et propose-la à quelqu'un cette semaine.",
"u": "https://quoteinvestigator.com/2019/06/30/deepest/"
},
{
"c": "La fin justifie les moyens.",
"a": "Nicolas Machiavel",
"s": "fausse",
"p": "Cette phrase n'est pas dans Le Prince (écrit vers 1513). C'est un résumé fait plus tard. Le passage le plus proche est au chapitre 18 : on juge surtout les princes au résultat.",
"e": "Sam veut construire une école. Pour cela, il vole l'argent de Tom. Le but est beau, mais le moyen est sale. Machiavel décrivait comment les princes gardent le pouvoir. Il notait que la foule regarde surtout le résultat. Décrire n'est pas toujours approuver.",
"f": "Avant une décision difficile, écris ton but, ton moyen, et qui va en payer le prix.",
"u": "https://csmonitor.com/USA/Politics/2011/0603/Political-misquotes-The-10-most-famous-things-never-actually-said/The-ends-justify-the-means.-Niccolo-Machiavelli"
},
{
"c": "Et pourtant, elle tourne !",
"a": "Galilée",
"s": "douteuse",
"p": "Première trace imprimée connue : Giuseppe Baretti, The Italian Library, 1757, plus d'un siècle après le procès de 1633. Un tableau ancien suggère que l'histoire circulait peut-être avant.",
"e": "Imagine que Nora t'oblige à dire que la rivière remonte la colline. Tu le dis, mais l'eau continue de descendre. Galilée a dû renier l'idée que la Terre tourne. La réplique est sans doute une légende. Elle rappelle qu'un fait ne change pas sur commande.",
"f": "Quand tout le monde répète une idée, cherche une mesure ou une observation qui la vérifie.",
"u": "https://en.wikipedia.org/wiki/And_yet_it_moves"
},
{
"c": "Qu'ils mangent de la brioche !",
"a": "Marie-Antoinette",
"s": "fausse",
"p": "Rousseau, Les Confessions, livre VI, écrit vers 1765. Il parle d'une « grande princesse » sans la nommer. Marie-Antoinette était alors une enfant, en Autriche.",
"e": "Le village manque de pain. Quelqu'un répond : prenez donc du gâteau ! La phrase montre une personne coupée des réalités. On l'a collée à la reine bien après. Une rumeur ressemble à une étiquette : une fois collée sur le mauvais bocal, elle tient longtemps.",
"f": "Avant de répéter une phrase choquante sur quelqu'un, cherche où et quand elle a été dite.",
"u": "https://en.wikipedia.org/wiki/Let_them_eat_cake"
},
{
"c": "Le succès, c'est d'aller d'échec en échec sans perdre son enthousiasme.",
"a": "Winston Churchill",
"s": "fausse",
"p": "Aucune trace chez Churchill. Une version proche figure dans un livre de David Guy Powers, How to Say a Few Words, 1953. Traduction.",
"e": "Un enfant apprend à marcher. Il tombe, rit, se relève et tombe encore. Personne ne dit qu'il a raté sa vie. L'idée est encourageante. Mais ajoute une chose : après chaque chute, regarde pourquoi tu es tombé. Sinon, tu gardes l'élan, pas la leçon.",
"f": "Après ton prochain échec, note une cause et un changement à essayer, puis recommence sous deux jours.",
"u": "https://quoteinvestigator.com/2014/06/28/success"
}
];
const VIES=[
{
"n": "Albert Einstein",
"d": "Né le 14 mars 1879 à Ulm (Allemagne), mort le 18 avril 1955 à Princeton (États-Unis)",
"p": "Un physicien qui a changé notre idée de la lumière, du temps, de l'espace et de la gravité.",
"e": [
{
"a": "1879",
"x": "Albert naît à Ulm, dans une famille juive allemande. Il grandit surtout à Munich. L'école stricte lui déplaît, mais il est bon en mathématiques."
},
{
"a": "1895 à 1896",
"x": "Il rate l'examen d'entrée de la grande école de Zurich, à cause des matières non scientifiques. Il passe un an au lycée d'Aarau, en Suisse, puis il est admis."
},
{
"a": "1900 à 1902",
"x": "Il a son diplôme, mais aucun poste d'enseignant. Il vit de petits cours. Le 23 juin 1902, il commence au bureau des brevets de Berne, où l'on examine les inventions."
},
{
"a": "1905",
"x": "À 26 ans, employé de bureau, il publie quatre articles majeurs. Ils portent sur l'effet photoélectrique, le mouvement brownien, la relativité restreinte et la formule E=mc²."
},
{
"a": "1915 à 1919",
"x": "Après des années d'efforts et d'erreurs, il présente la relativité générale en novembre 1915. L'éclipse du 29 mai 1919 confirme que le Soleil dévie la lumière. Il devient célèbre."
},
{
"a": "1922",
"x": "Il reçoit avec un an de retard le prix Nobel de physique 1921. On le récompense surtout pour l'effet photoélectrique, pas pour la relativité, encore discutée."
},
{
"a": "1927 à 1935",
"x": "Il s'oppose à Niels Bohr sur la physique quantique, la science du minuscule. Il refuse que le hasard ait le dernier mot. Aucun des deux ne cède."
},
{
"a": "1933 à 1955",
"x": "Hitler arrive au pouvoir. Einstein quitte l'Allemagne et s'installe à Princeton en octobre 1933. Il cherche une théorie unique de la nature jusqu'à sa mort, sans la trouver."
}
],
"o": [
{
"t": "L'effet photoélectrique",
"x": "Tom veut faire tomber une pomme de l'arbre. Mille boules de coton n'y font rien, un seul caillou suffit. La lumière agit aussi par petits paquets d'énergie. Un paquet trop faible n'arrache rien au métal, même si la lampe éclaire très fort."
},
{
"t": "Le mouvement brownien",
"x": "Un gros ballon flotte au-dessus d'une foule. Il bouge en zigzag, car des mains invisibles de loin le poussent. Un grain de poussière dans l'eau fait pareil. Einstein a montré que des molécules, trop petites pour être vues, le bousculent."
},
{
"t": "La relativité restreinte et E=mc²",
"x": "Deux horloges identiques se séparent. L'une voyage très vite, puis revient. Elle a compté un peu moins de temps que celle restée au village. Einstein montre aussi que la matière est de l'énergie serrée, comme un ressort comprimé dans une boîte."
},
{
"t": "La relativité générale",
"x": "Pose une boule lourde sur un drap tendu. Le drap se creuse, et une bille lancée à côté tourne autour. Le Soleil courbe l'espace et le temps un peu comme cela. La Terre suit cette courbe. L'image aide, mais elle reste simplifiée."
}
],
"r": "Refusé plusieurs fois comme enseignant, il a accepté un emploi modeste. Il a continué ses recherches à côté et discuté régulièrement avec des amis. Chassé par le nazisme, il a repris son travail ailleurs.",
"l": "Prends une question simple, par exemple « pourquoi le ciel est bleu ? ». Écris ta propre explication en cinq lignes, puis vérifie ce qui manque.",
"m": "Non, Einstein n'était pas nul en maths. Il y était très bon dès l'enfance. Il a raté un concours en 1895, avec environ deux ans d'avance sur l'âge normal.",
"u": [
"https://www.nobelprize.org/prizes/physics/1921/einstein/biographical/",
"https://www.ige.ch/en/about-us/the-history-of-the-ipi/einstein/einstein-at-the-patent-office"
]
},
{
"n": "Nikola Tesla",
"d": "Né le 10 juillet 1856 à Smiljan (empire d'Autriche, aujourd'hui en Croatie), mort le 7 janvier 1943 à New York (États-Unis)",
"p": "Un inventeur qui a aidé à amener l'électricité loin des centrales, jusque dans les villes.",
"e": [
{
"a": "1856",
"x": "Nikola naît dans une famille serbe, à Smiljan. Son père est prêtre orthodoxe. Plus tard, il raconte que sa mère fabriquait elle-même des outils pour la maison."
},
{
"a": "1875 à 1878",
"x": "Il étudie à l'école technique de Graz, en Autriche. Il finit par abandonner sans diplôme. Il coupe même les liens avec sa famille pour cacher cet échec."
},
{
"a": "1882",
"x": "À Budapest, il imagine un moteur que des aimants font tourner sans contact qui frotte. Il a l'idée, mais pas encore l'argent pour la vendre."
},
{
"a": "1884 à 1887",
"x": "Il arrive à New York et travaille quelques mois chez Edison, puis part. Ses associés l'écartent de sa propre société. Pour vivre, il creuse des fossés à la journée."
},
{
"a": "1888 à 1893",
"x": "Il fait breveter son moteur, et l'industriel George Westinghouse achète les droits. En 1893, leur courant alternatif éclaire l'Exposition universelle de Chicago."
},
{
"a": "1895",
"x": "Le 13 mars, un incendie détruit son laboratoire de New York. Il perd ses machines et ses notes. Il recommence ailleurs. En 1898, il montre un petit bateau guidé par radio."
},
{
"a": "1901 à 1905",
"x": "Il construit la grande tour de Wardenclyffe pour envoyer des messages sans fil. Le banquier J. P. Morgan refuse de payer davantage. Le projet s'arrête et la tour sera démolie."
},
{
"a": "1943",
"x": "Il meurt seul dans sa chambre d'hôtel à New York, à 86 ans, presque sans argent. Ses moteurs, eux, tournent déjà dans les usines du monde entier."
}
],
"o": [
{
"t": "Le moteur à champ tournant",
"x": "Imagine un cercle d'enfants autour d'un manège. Chacun pousse à son tour, juste au bon moment. Le manège tourne sans jamais s'arrêter. Dans le moteur de Tesla, des aimants électriques s'allument ainsi l'un après l'autre et entraînent l'axe central."
},
{
"t": "Un système pour le courant alternatif",
"x": "Le courant alternatif change de sens très vite, comme une scie qui va et vient. On peut facilement augmenter sa tension, c'est-à-dire sa poussée. Il voyage alors loin avec peu de pertes, de la rivière de Tom jusqu'au four de Léa."
},
{
"t": "Le bateau commandé à distance",
"x": "C'est l'ancêtre de la voiture télécommandée. En 1898, Tesla pilote un petit bateau en métal sans le toucher et sans fil. Des ondes radio invisibles portent ses ordres, comme un sifflet dirige un chien de berger à travers le champ."
}
],
"r": "Ruiné par ses associés, il a creusé des fossés avant de trouver de nouveaux soutiens. Après l'incendie de 1895, il a rouvert un laboratoire. À Wardenclyffe, l'argent a manqué et il a échoué.",
"l": "Avant de fabriquer ou réparer quelque chose, ferme les yeux deux minutes. Imagine chaque étape, note les pièces nécessaires, puis commence.",
"m": "Non, Tesla n'a pas inventé le courant alternatif, connu avant lui. Il a créé un moteur et un système pratiques. L'Italien Galileo Ferraris avait aussi trouvé le champ tournant, de son côté.",
"u": [
"https://www.gothamcenter.org/blog/places-of-invention-nikola-teslas-life-in-new-york",
"https://teslauniverse.com/nikola-tesla/timeline/1895/5th-ave-lab-burns"
]
},
{
"n": "Marie Curie",
"d": "Née Maria Skłodowska le 7 novembre 1867 à Varsovie (Pologne, alors sous domination russe), morte le 4 juillet 1934 en Haute-Savoie (France)",
"p": "Une physicienne et chimiste qui a découvert le polonium et le radium, et reçu deux prix Nobel.",
"e": [
{
"a": "1867 à 1878",
"x": "Maria grandit à Varsovie, dans une famille d'enseignants. Sa grande sœur meurt du typhus en 1876. Sa mère meurt de la tuberculose en 1878. Maria a dix ans."
},
{
"a": "1886 à 1889",
"x": "L'université de Varsovie refuse les femmes. Maria suit des cours clandestins, puis garde les enfants d'une famille riche. Son salaire aide sa sœur Bronia à étudier à Paris."
},
{
"a": "1891 à 1894",
"x": "Elle rejoint enfin Paris et la Sorbonne. Elle vit dans une petite chambre froide. En 1893, elle finit première en physique, puis deuxième en mathématiques l'année suivante."
},
{
"a": "1898",
"x": "Avec son mari Pierre, elle annonce le polonium en juillet et le radium en décembre. Ils trient ensuite des tonnes de minerai dans un hangar mal chauffé."
},
{
"a": "1903 à 1906",
"x": "Elle partage le Nobel de physique avec Pierre et Henri Becquerel. Le 19 avril 1906, Pierre meurt écrasé par une voiture à cheval. Elle reprend ses cours à la Sorbonne."
},
{
"a": "1911",
"x": "L'Académie des sciences lui préfère un homme, à deux voix près. Des journaux attaquent sa vie privée. La même année, elle reçoit un second Nobel, celui de chimie."
},
{
"a": "1914 à 1918",
"x": "Pendant la guerre, elle équipe des voitures avec des appareils à rayons X. Avec sa fille Irène, elle forme des femmes à s'en servir près du front."
},
{
"a": "1934",
"x": "Elle meurt à 66 ans d'une grave maladie du sang. Les rayonnements reçus pendant des années en sont très probablement la cause. À l'époque, on connaissait mal ce danger."
}
],
"o": [
{
"t": "La radioactivité vient de l'atome",
"x": "Certaines matières envoient des rayons toutes seules, comme une braise qui chauffe sans qu'on la rallume. Marie mesure ces rayons avec patience. Elle comprend qu'ils viennent du cœur même de la matière, l'atome, et non d'une réaction chimique. Elle nomme cela la radioactivité."
},
{
"t": "Le polonium et le radium",
"x": "Imagine Léa qui cherche une pincée de sel cachée dans un camion de farine. Marie fait pareil avec un minerai. Elle dissout, filtre et recommence des milliers de fois. En 1902, elle obtient environ un dixième de gramme de chlorure de radium."
},
{
"t": "Les voitures à rayons X",
"x": "Un médecin sans radiographie cherche une balle dans un corps comme on cherche une clé dans le noir. Les rayons X allument la lumière. Marie amène l'appareil jusqu'aux blessés, dans une voiture, au lieu de faire voyager les blessés."
}
],
"r": "Interdite d'université, elle a travaillé des années comme gouvernante avant de partir. Veuve à 38 ans, elle a repris les cours de son mari. Attaquée dans la presse, elle est allée recevoir son second Nobel.",
"l": "Choisis une tâche longue. Découpe-la en gestes de vingt minutes, fais le premier aujourd'hui et note le résultat dans un cahier.",
"m": "Non, elle n'était pas la simple assistante de Pierre. C'est elle qui a choisi d'étudier ces rayons mystérieux. Pierre a laissé ses propres recherches pour la rejoindre.",
"u": [
"https://www.nobelprize.org/prizes/physics/1903/marie-curie/biographical/",
"https://history.aip.org/exhibits/curie/scandal1.htm"
]
},
{
"n": "Léonard de Vinci",
"d": "Né le 15 avril 1452 à Vinci ou tout près (Italie), mort le 2 mai 1519 au Clos Lucé, à Amboise (France)",
"p": "Un peintre qui dessinait tout pour comprendre : les corps, l'eau, les oiseaux et les machines.",
"e": [
{
"a": "1452",
"x": "Léonard naît hors mariage, d'un notaire de Florence et d'une jeune femme nommée Caterina. Il ne fait pas d'études en latin, la langue des savants de l'époque."
},
{
"a": "Années 1460 à 1472",
"x": "Adolescent, il apprend le métier dans l'atelier du maître Verrocchio, à Florence. Vers 1472, à 20 ans, il entre dans la guilde des peintres, l'association du métier."
},
{
"a": "1481",
"x": "Des moines lui commandent un grand tableau, « L'Adoration des mages ». Il part pour Milan sans le finir. Beaucoup de ses projets resteront ainsi inachevés."
},
{
"a": "1482 à 1499",
"x": "À Milan, il prépare un cheval de bronze géant. Le bronze part faire des canons. En 1499, des soldats français prennent son modèle en argile pour cible."
},
{
"a": "Vers 1495 à 1498",
"x": "Il peint « La Cène » sur un mur sec, avec une technique qu'il essaie. La peinture s'abîme déjà vingt ans plus tard. L'œuvre reste pourtant immense."
},
{
"a": "À partir de 1503",
"x": "À Florence, il commence « La Joconde », qu'il garde des années. Il lance aussi une énorme peinture de bataille. La technique pose problème et il l'abandonne."
},
{
"a": "1510 à 1511",
"x": "Il étudie des corps humains avec un professeur, Marcantonio della Torre. La peste tue ce dernier en 1511. Le livre prévu ne paraît pas et les dessins restent cachés."
},
{
"a": "Vers 1516 à 1519",
"x": "Le roi François Ier l'invite en France et le loge à Amboise. Il y meurt à 67 ans et laisse des milliers de pages de notes à son élève Melzi."
}
],
"o": [
{
"t": "« La Joconde » et le flou doux",
"x": "Regarde une colline dans la brume du matin. Tu ne vois aucun trait net, seulement des passages doux. Léonard peint le visage ainsi, avec des couches très fines. Les coins de la bouche restent flous. Le sourire semble donc changer quand tu regardes."
},
{
"t": "Les dessins du corps humain",
"x": "Pour comprendre une horloge, il faut l'ouvrir. Léonard fait pareil avec le corps, sur des morts. Il dessine les os, les muscles et le cœur sous plusieurs angles, comme un plan de montage. Ses dessins étaient en avance, mais presque personne ne les a vus."
},
{
"t": "Les machines volantes",
"x": "Léonard observe longtemps les oiseaux, puis dessine des ailes pour l'homme. C'est comme vouloir soulever un bœuf avec un bras d'enfant. Nos muscles sont trop faibles pour battre de si grandes ailes. Son idée ne marche pas, mais sa façon d'observer reste un modèle."
}
],
"r": "Quand une œuvre échouait ou s'arrêtait, il gardait ses observations dans des carnets. Quand Milan est tombée, il a changé de ville et de protecteur. Il n'a pourtant pas publié ses recherches.",
"l": "Prends une feuille et dessine un objet pendant dix minutes, même mal. Écris à côté trois questions sur son fonctionnement.",
"m": "Non, il n'a pas inventé un hélicoptère qui volait. Sa « vis aérienne » est un dessin. En taille réelle, elle n'aurait pas pu décoller avec les matériaux et la force de l'époque.",
"u": [
"https://www.rct.uk/collection/themes/exhibitions/leonardo-da-vinci-a-life-in-drawing/the-queens-gallery-buckingham/the-sforza-monument",
"https://www.nationalgallery.org.uk/artists/leonardo-da-vinci"
]
},
{
"n": "Isaac Newton",
"d": "Né le 25 décembre 1642 à Woolsthorpe (Angleterre), soit le 4 janvier 1643 dans notre calendrier. Mort le 20 mars 1727 à Kensington, près de Londres, soit le 31 mars dans notre calendrier",
"p": "Un savant anglais qui a montré que la même force fait tomber une pomme et tourner la Lune.",
"e": [
{
"a": "1642 à 1653",
"x": "Son père meurt trois mois avant sa naissance. Quand Isaac a trois ans, sa mère se remarie et part. Sa grand-mère l'élève. Sa mère revient en 1653."
},
{
"a": "1661",
"x": "Il entre au Trinity College de Cambridge. Pour payer ses études, il rend des services à des étudiants plus riches. Il lit seul les savants les plus récents."
},
{
"a": "1665 à 1667",
"x": "La peste ferme l'université. Isaac rentre à la ferme familiale, à Woolsthorpe. Il y travaille beaucoup sur les mathématiques, la lumière et la gravité."
},
{
"a": "1668 à 1672",
"x": "Il fabrique un petit télescope avec un miroir. En 1669, il devient professeur à Cambridge. En 1672, il entre à la Royal Society, l'assemblée des savants anglais."
},
{
"a": "1672 à 1675",
"x": "Il publie ses idées sur les couleurs. Robert Hooke les critique durement. Newton supporte très mal ces attaques. Il se replie et hésite longtemps à publier la suite."
},
{
"a": "1687",
"x": "L'astronome Edmond Halley le pousse à écrire et veille à l'impression. Le livre, appelé « Principia », donne les lois du mouvement et de la gravitation."
},
{
"a": "1693",
"x": "Il dort et mange mal depuis des mois. Il traverse une grave crise et croit que ses amis complotent contre lui. Il s'excuse ensuite et se rétablit."
},
{
"a": "1696 à 1727",
"x": "Il part à Londres diriger la fabrication des pièces de monnaie. En 1703, il préside la Royal Society. En 1704, il publie enfin son livre sur la lumière."
}
],
"o": [
{
"t": "La gravitation universelle",
"x": "Tom lance une pomme : elle retombe. Il lance plus fort : elle retombe plus loin. Avec une force énorme, elle suivrait la courbe de la Terre sans jamais toucher le sol. La Lune fait cela. Elle tombe sans cesse vers nous, mais toujours à côté."
},
{
"t": "Les trois lois du mouvement",
"x": "Pousse un chariot vide, puis un chariot plein. Le plein démarre moins vite avec la même force. S'il roule sans frottement, il continue tout seul. Et quand tu le pousses, il te pousse aussi. Newton transforme ces trois idées en règles de calcul."
},
{
"t": "La lumière blanche contient les couleurs",
"x": "Pense à un sac de billes mélangées. De loin, tu vois une seule couleur. Si tu les tries, chacune apparaît. Le prisme, un morceau de verre taillé, trie la lumière blanche. Il montre le rouge, le jaune, le vert et le bleu qu'elle contenait déjà."
},
{
"t": "Le télescope à miroir",
"x": "À l'époque, les lentilles entouraient les étoiles de franges colorées, comme un dessin qui bave. Newton remplace la grosse lentille par un miroir courbe. Il rassemble la lumière comme un bol rassemble la pluie. Les plus grands télescopes actuels utilisent encore des miroirs."
}
],
"r": "Chassé de l'université par la peste, il a continué ses recherches seul à la ferme. Blessé par les critiques, il s'est souvent isolé. Il a fallu l'aide de Halley pour qu'il publie son grand livre.",
"l": "Quand un projet est bloqué, montre-le à une personne de confiance aujourd'hui. Demande-lui une seule chose précise à améliorer.",
"m": "Non, aucune source ne dit que la pomme lui est tombée sur la tête. Newton a raconté, très âgé, avoir vu une pomme tomber. La théorie complète a demandé environ vingt ans.",
"u": [
"https://newtonproject.ox.ac.uk/his-life-and-work-at-a-glance",
"https://newtonproject.ox.ac.uk/tour/newtons-troubled-mind"
]
},
{
"n": "Charles Darwin",
"d": "Né le 12 février 1809 à Shrewsbury (Angleterre), mort le 19 avril 1882 à Down House, dans le Kent (Angleterre)",
"p": "Un naturaliste qui a expliqué comment les espèces vivantes changent avec le temps.",
"e": [
{
"a": "1809 à 1817",
"x": "Charles naît dans une famille aisée. Son père est médecin. Sa mère meurt quand il a huit ans. Il adore ramasser des coquillages, des cailloux et des insectes."
},
{
"a": "1825 à 1831",
"x": "Il étudie la médecine à Édimbourg, mais ne supporte pas les opérations, faites sans anesthésie. Il abandonne. Il part à Cambridge pour devenir pasteur et obtient son diplôme."
},
{
"a": "1831 à 1836",
"x": "Il embarque sur le « Beagle » le 27 décembre 1831. Le voyage autour du monde dure presque cinq ans. Il a le mal de mer, mais remplit ses carnets."
},
{
"a": "1837 à 1842",
"x": "À Londres, des experts étudient ses oiseaux et ses fossiles. Il trouve l'idée de la sélection naturelle. Il n'ose pas la publier. Souvent malade, il s'installe à la campagne en 1842."
},
{
"a": "1851",
"x": "Sa fille Annie meurt le 23 avril, à dix ans. Il est auprès d'elle. Ce deuil le marque profondément. Il écrit quelques pages pour garder son souvenir."
},
{
"a": "1858",
"x": "Alfred Wallace lui envoie la même idée que la sienne. Des amis font lire leurs deux textes le 1er juillet. Darwin est absent : son bébé vient de mourir."
},
{
"a": "1859",
"x": "Il publie « L'Origine des espèces » le 24 novembre. Le livre se vend vite et provoque de grands débats. Darwin répond surtout par des lettres et de nouvelles preuves."
},
{
"a": "1871 à 1882",
"x": "Il publie un livre sur l'origine des humains, puis étudie les plantes et les vers de terre. Il meurt chez lui et repose à l'abbaye de Westminster."
}
],
"o": [
{
"t": "La sélection naturelle",
"x": "Tom a des lapins blancs et des lapins bruns. Le renard repère mieux les blancs sur la terre brune. Les bruns survivent plus souvent et ont plus de petits bruns. Après beaucoup de générations, le groupe a changé. Personne ne l'a décidé."
},
{
"t": "Un grand arbre de famille",
"x": "Toi et ton cousin partagez des grands-parents. Darwin dit la même chose des espèces. En remontant très loin, le chat et le lion ont un ancêtre commun. En remontant encore plus, tous les êtres vivants se rejoignent, comme les branches d'un même arbre."
},
{
"t": "Le travail des vers de terre",
"x": "Tom croit que son champ ne bouge pas. Pourtant, des milliers de petits laboureurs y travaillent chaque nuit. Darwin a montré que les vers avalent la terre et la remontent. Un geste minuscule, répété pendant des années, peut enterrer une grosse pierre."
}
],
"r": "Souvent malade, il travaillait par courtes périodes, à la maison. Pendant vingt ans, il a rassemblé des preuves et noté les objections. Après la lettre de Wallace, il a accepté d'annoncer l'idée ensemble.",
"l": "Prends une de tes opinions. Écris l'argument le plus fort contre elle, puis cherche un fait qui pourrait te faire changer d'avis.",
"m": "L'expression « survie du plus apte » vient de Herbert Spencer, en 1864. Darwin l'a reprise en 1869. Elle ne veut pas dire « loi du plus fort », mais « le mieux adapté à son milieu ».",
"u": [
"https://darwin-online.org.uk/timeline.html",
"https://darwinproject.ac.uk/survival-of-the-fittest"
]
},
{
"n": "Ada Lovelace",
"d": "Née le 10 décembre 1815 à Londres (Angleterre), morte le 27 novembre 1852 à Londres",
"p": "Une mathématicienne anglaise qui a décrit ce qu'un ordinateur pourrait faire, un siècle avant les premiers.",
"e": [
{
"a": "1815 à 1816",
"x": "Ada est la fille du célèbre poète Lord Byron. Ses parents se séparent quelques semaines après sa naissance. Elle ne reverra jamais son père. Sa mère lui fait apprendre les mathématiques."
},
{
"a": "1828 à 1831",
"x": "À douze ans, elle étudie les oiseaux et imagine une machine volante. En 1829, une rougeole la laisse paralysée. En 1831, elle remarche avec des béquilles."
},
{
"a": "1833",
"x": "À 17 ans, elle rencontre l'inventeur Charles Babbage. Il lui montre une partie de sa machine à calculer. Elle est fascinée et veut comprendre comment elle marche."
},
{
"a": "1835 à 1841",
"x": "Elle épouse William King et devient plus tard comtesse de Lovelace. Elle a trois enfants. Vers 1840, elle reprend des études avancées avec le mathématicien Augustus De Morgan."
},
{
"a": "1842 à 1843",
"x": "Elle traduit un article sur la nouvelle machine de Babbage. Elle ajoute ses propres notes, environ trois fois plus longues que le texte. Elles paraissent en 1843."
},
{
"a": "Fin des années 1840",
"x": "Babbage ne trouve pas l'argent pour finir sa machine. Le programme d'Ada ne tournera donc jamais de son vivant. Elle perd aussi de grosses sommes aux courses de chevaux."
},
{
"a": "1852",
"x": "Elle meurt d'un cancer à 36 ans, après de longues souffrances. Elle est enterrée près de son père, comme elle l'avait demandé. Son travail sera redécouvert au 20e siècle."
}
],
"o": [
{
"t": "Un programme avant les ordinateurs",
"x": "Léa écrit une recette si précise qu'un inconnu peut la suivre sans réfléchir. Ada fait pareil pour une machine. Dans sa note G, elle détaille, étape par étape, le calcul d'une suite de nombres difficiles, les nombres de Bernoulli."
},
{
"t": "La machine au-delà des nombres",
"x": "Un métier à tisser peut faire une fleur ou un oiseau, selon les cartes qu'on lui donne. Ada comprend que la machine peut suivre le même principe. Si on traduit la musique en symboles, elle pourrait travailler sur des sons, et pas seulement des chiffres."
},
{
"t": "Une limite clairement posée",
"x": "Un four cuit très bien le pain, mais il n'invente pas la recette. Ada écrit que la machine de Babbage n'a pas la prétention de créer. Elle fait ce qu'on sait lui commander. Cette question reste discutée aujourd'hui avec l'intelligence artificielle."
}
],
"r": "Clouée au lit par la maladie, elle a continué ses leçons. Adulte et mère de trois enfants, elle a repris des études. Elle a corrigé ses notes avec Babbage, par lettres, jusqu'à leur publication.",
"l": "Écris la recette exacte d'un geste banal, comme faire un café. Donne-la à quelqu'un qui doit la suivre à la lettre, puis corrige les oublis.",
"m": "On l'appelle souvent « première programmeuse ». C'est discuté : Babbage avait écrit des programmes avant, sans les publier. Le sien est le premier publié aussi complet. Sa vision au-delà du calcul est très originale.",
"u": [
"https://mathshistory.st-andrews.ac.uk/Biographies/Lovelace/",
"https://www.computerhistory.org/babbage/adalovelace/"
]
},
{
"n": "Alan Turing",
"d": "Né le 23 juin 1912 à Londres (Angleterre), mort le 7 juin 1954 à Wilmslow (Angleterre)",
"p": "Un mathématicien anglais qui a posé les bases de l'informatique et aidé à lire les messages secrets nazis.",
"e": [
{
"a": "1912 à 1926",
"x": "Alan naît à Londres. Ses parents travaillent en Inde et le confient souvent à une autre famille. Il aime les sciences, que ses écoles prennent peu au sérieux."
},
{
"a": "1930",
"x": "Son grand ami Christopher Morcom meurt de la tuberculose le 13 février. Alan est bouleversé. Il continue les sciences qu'ils aimaient ensemble et écrit à la mère de Christopher."
},
{
"a": "1936 à 1938",
"x": "À 24 ans, il décrit une machine imaginaire capable de suivre n'importe quelle suite d'instructions. Il part ensuite à Princeton et y obtient son doctorat en 1938."
},
{
"a": "1939 à 1945",
"x": "À Bletchley Park, il attaque Enigma, la machine à coder allemande. Il conçoit la « Bombe », installée en mars 1940. Il s'appuie sur le travail de mathématiciens polonais."
},
{
"a": "1945 à 1950",
"x": "Il dessine les plans d'un ordinateur, mais le projet avance trop lentement. Il part à Manchester. En 1950, il publie un article célèbre : une machine peut-elle penser ?"
},
{
"a": "1952",
"x": "Il est condamné parce qu'il est homosexuel, ce que la loi punit alors. On lui impose un traitement hormonal. Il perd aussi le droit de travailler sur les codes secrets."
},
{
"a": "1954",
"x": "Il meurt chez lui, empoisonné au cyanure, à 41 ans. L'enquête conclut à un suicide. Certains historiens pensent qu'un accident reste possible."
},
{
"a": "2009 à 2013",
"x": "En 2009, le gouvernement britannique présente ses excuses. Le 24 décembre 2013, la reine lui accorde un pardon officiel. Son rôle pendant la guerre était longtemps resté secret."
}
],
"o": [
{
"t": "La machine universelle",
"x": "Imagine un cuisinier qui ne connaît aucun plat, mais suit parfaitement chaque recette. Change la recette, il fait un autre plat. Turing décrit une machine de ce genre. Une seule machine peut tout faire, si on change ses instructions. Ton téléphone fonctionne ainsi."
},
{
"t": "La « Bombe » contre Enigma",
"x": "Enigma ressemble à un cadenas avec un nombre immense de combinaisons, changé chaque jour. Les essayer une par une serait impossible. Turing devine un mot du message, comme « météo ». La machine élimine alors très vite toutes les combinaisons qui ne collent pas."
},
{
"t": "Le jeu de l'imitation",
"x": "Malik reçoit des petits mots glissés sous une porte. Il pose des questions et lit les réponses. Est-ce une personne ou une machine derrière ? S'il se trompe souvent, la machine imite bien la conversation. Cela ne prouve pas qu'elle ressent quelque chose."
},
{
"t": "Les taches des animaux",
"x": "Verse deux encres qui se repoussent et se mélangent sur une assiette. Des taches ou des rayures peuvent apparaître. En 1952, Turing propose que deux substances chimiques fassent un peu pareil dans un embryon. Cette idée inspire encore les biologistes."
}
],
"r": "Après la mort de son ami, il s'est appuyé sur ses études. Pendant son procès, il n'a pas nié son homosexualité. Il a continué ses recherches en biologie malgré la condamnation.",
"l": "Prends un gros problème et élimine d'abord. Écris dix solutions possibles, puis raye toutes celles qu'un seul fait connu rend impossibles.",
"m": "Non, il n'a pas percé Enigma tout seul. Des mathématiciens polonais, dont Marian Rejewski, lisaient des messages dès les années 1930. Ils ont partagé leur savoir en juillet 1939. À Bletchley, des milliers de personnes ont aidé.",
"u": [
"https://plato.stanford.edu/entries/turing/",
"https://www.gov.uk/government/news/royal-pardon-for-ww2-code-breaker-dr-alan-turing"
]
},
{
"n": "Ibn al-Haytham",
"d": "Né vers 965 à Bassora (Irak actuel), mort vers 1040, sans doute au Caire (Égypte)",
"p": "Un savant de langue arabe qui a étudié la lumière avec des expériences, il y a mille ans.",
"e": [
{
"a": "Vers 965",
"x": "Il naît à Bassora, une grande ville de savoir. En Europe, on l'appellera plus tard Alhazen. On connaît mal sa vie, racontée surtout par des auteurs venus bien après lui."
},
{
"a": "Vers l'an 1000",
"x": "Selon ces récits, il pense pouvoir régler les crues du Nil. Le calife al-Hakim, maître de l'Égypte, l'invite au Caire pour réaliser ce projet immense."
},
{
"a": "Peu après",
"x": "En remontant le fleuve, il comprend que son plan est impossible avec les moyens de l'époque. Il doit l'avouer à un souverain réputé dangereux et imprévisible."
},
{
"a": "Jusqu'en 1021",
"x": "On raconte qu'il fait semblant d'être fou pour échapper à la punition. Il aurait été enfermé chez lui jusqu'à la mort du calife. Cette histoire reste incertaine."
},
{
"a": "Vers 1011 à 1021",
"x": "Il écrit son « Livre d'optique », en sept parties. Il y décrit des expériences que le lecteur peut refaire. Les dates exactes de l'écriture sont discutées."
},
{
"a": "Après 1021",
"x": "Il vit près de la mosquée al-Azhar, au Caire. Il gagne sa vie en copiant à la main de grands livres de mathématiques. Il enseigne et continue d'écrire."
},
{
"a": "Vers 1040 et après",
"x": "Il meurt vers 75 ans. Son livre est traduit en latin vers l'an 1200. Il influence longtemps des savants d'Europe, comme Roger Bacon et Kepler."
}
],
"o": [
{
"t": "L'œil reçoit la lumière",
"x": "Certains savants grecs pensaient que l'œil lançait des rayons, comme une lampe de poche. Ibn al-Haytham dit l'inverse. La lumière frappe la pomme de Tom, rebondit et entre dans ton œil. Voilà pourquoi tu ne vois rien dans une pièce totalement noire."
},
{
"t": "La chambre noire",
"x": "Mets-toi dans une pièce sombre avec un petit trou dans le mur. Plusieurs lampes brillent dehors. Chacune dessine sa propre tache à l'intérieur, sans se mélanger aux autres. Il montre ainsi que la lumière voyage en ligne droite, comme un fil bien tendu."
},
{
"t": "Vérifier même les grands maîtres",
"x": "Au village, un vieux livre dit que le puits est vide. Avant de le croire, Nora descend un seau. Ibn al-Haytham fait pareil avec Ptolémée, le grand astronome grec. Il relit, compare et écrit un livre entier sur ses erreurs."
}
],
"r": "Il a reconnu que son projet sur le Nil ne marcherait pas. Confiné chez lui selon la tradition, il aurait continué à étudier. Ensuite, il a vécu simplement, en copiant des livres.",
"l": "Prends une chose que tu crois parce qu'un expert l'a dite. Trouve comment la tester toi-même, ou cherche une deuxième source indépendante.",
"m": "On le dit parfois « premier vrai scientifique » ou inventeur de la chambre noire. C'est exagéré : d'autres avaient déjà expérimenté et décrit l'image du petit trou. Lui l'a étudiée avec une rigueur remarquable.",
"u": [
"https://mathshistory.st-andrews.ac.uk/Biographies/Al-Haytham/",
"https://www.nature.com/articles/518164a"
]
},
{
"n": "Galilée",
"d": "Né le 15 février 1564 à Pise (Italie), mort le 8 janvier 1642 à Arcetri, près de Florence (Italie)",
"p": "Un savant italien qui a tourné une lunette vers le ciel et mesuré comment les objets tombent.",
"e": [
{
"a": "1564",
"x": "Galileo Galilei naît à Pise. Son père est musicien et la famille a peu d'argent. Il rêve d'une carrière sûre pour son fils : la médecine."
},
{
"a": "Vers 1581 à 1585",
"x": "Il commence des études de médecine à Pise, mais préfère les mathématiques. Il quitte l'université sans diplôme. Il donne alors des cours privés pour vivre."
},
{
"a": "1589 à 1592",
"x": "Il devient professeur de mathématiques à Pise, puis à Padoue. Son salaire est faible au début. Il doit aussi aider sa famille après la mort de son père."
},
{
"a": "1609 à 1610",
"x": "Il entend parler d'une lunette inventée aux Pays-Bas. Il en fabrique de bien meilleures. En janvier 1610, il voit quatre lunes autour de Jupiter et publie vite sa découverte."
},
{
"a": "1616",
"x": "L'Église lui ordonne de ne plus défendre l'idée que la Terre tourne autour du Soleil. Le livre de l'astronome Copernic est suspendu. Galilée se fait plus prudent."
},
{
"a": "1632 à 1633",
"x": "Il publie un dialogue qui penche clairement pour Copernic. L'Inquisition, le tribunal de l'Église, le juge. Le 22 juin 1633, il doit renier ses idées à genoux."
},
{
"a": "1634 à 1638",
"x": "Il finit sa vie assigné à résidence. Sa fille Maria Celeste meurt en 1634. Il perd la vue. Il termine pourtant un grand livre, imprimé aux Pays-Bas en 1638."
},
{
"a": "1642",
"x": "Il meurt à 77 ans dans sa maison d'Arcetri, avec des élèves auprès de lui. Sa tombe reste discrète. On lui offrira un vrai monument en 1737."
}
],
"o": [
{
"t": "Les lunes de Jupiter",
"x": "Au village, tout le monde croit que chaque chose tourne autour de la place centrale. Galilée regarde plus loin et voit des enfants tourner autour d'un autre village. Quatre lunes tournent autour de Jupiter. Donc tout ne tourne pas autour de la Terre."
},
{
"t": "La chute des corps",
"x": "Lâche une grosse pierre et une petite de la même hauteur. Elles arrivent presque ensemble. Galilée fait rouler des billes sur une pente, pour ralentir la chute et la mesurer. Il découvre que la vitesse augmente régulièrement, comme un vélo dans une descente."
},
{
"t": "Les montagnes de la Lune",
"x": "Au lever du soleil, le clocher du village est éclairé avant la rue. Galilée voit la même chose sur la Lune. Des points brillent déjà dans la partie sombre. Il comprend que ce sont des sommets. La Lune a des montagnes, comme la Terre."
}
],
"r": "Forcé de renier ses idées, il a obéi pour éviter pire. Enfermé chez lui, en deuil et presque aveugle, il est revenu à ses anciennes études sur le mouvement. Des élèves l'ont aidé.",
"l": "Au lieu de discuter dans le vide, mesure. Chronomètre un trajet ou compte une dépense pendant une semaine, puis compare avec ce que tu croyais.",
"m": "La phrase « Et pourtant, elle tourne » est probablement une légende. Aucun témoin de son procès ne la rapporte. On la trouve imprimée seulement en 1757, plus de cent ans après sa mort.",
"u": [
"https://plato.stanford.edu/entries/galileo/",
"https://www.scientificamerican.com/blog/observations/did-galileo-truly-say-and-yet-it-moves-a-modern-detective-story/"
]
},
{
"n": "Katherine Johnson",
"d": "Née le 26 août 1918 à White Sulphur Springs (Virginie-Occidentale, États-Unis), morte le 24 février 2020 à Newport News (Virginie, États-Unis)",
"p": "Une mathématicienne de la NASA qui a calculé la route de fusées avec des astronautes à bord.",
"e": [
{
"a": "1918 à 1937",
"x": "Petite, Katherine compte tout. Près de chez elle, les enfants noirs ne peuvent pas aller au lycée. Sa famille s'installe plus loin. Elle y entre à dix ans et finit l'université à 18."
},
{
"a": "1939",
"x": "Elle devient enseignante. Puis elle est choisie parmi les trois premiers étudiants noirs admis en études avancées à l'université de Virginie-Occidentale. Elle s'arrête vite pour fonder une famille."
},
{
"a": "1953",
"x": "Elle entre au centre de recherche de Langley, dans une équipe de calculatrices noires, séparée des Blanches. Après deux semaines, on la prête aux ingénieurs. Elle y restera."
},
{
"a": "1956",
"x": "Son mari, James Goble, meurt d'un cancer en décembre. Elle élève seule leurs trois filles et continue son travail. Elle se remariera en 1959 avec James Johnson."
},
{
"a": "1960 à 1961",
"x": "Elle signe un rapport avec l'ingénieur Ted Skopinski. C'est une première pour une femme de sa division. En mai 1961, elle calcule la trajectoire d'Alan Shepard, premier Américain dans l'espace."
},
{
"a": "1962",
"x": "John Glenn doit faire le tour de la Terre. Il se méfie des nouveaux ordinateurs. Il demande que Katherine refasse les calculs à la main. Elle les confirme et il part."
},
{
"a": "1969 à 1986",
"x": "Elle participe aux calculs du programme Apollo, qui mène des hommes sur la Lune. Elle travaille aussi sur la navette spatiale. Elle prend sa retraite en 1986, après 33 ans."
},
{
"a": "2015 à 2020",
"x": "Longtemps inconnue du public, elle reçoit la médaille présidentielle de la Liberté en 2015. Un livre et un film racontent son histoire en 2016. Elle meurt à 101 ans."
}
],
"o": [
{
"t": "Le trajet d'Alan Shepard",
"x": "Lance une balle à un ami. Elle monte, puis redescend en formant une courbe. Katherine calcule la même courbe pour une capsule spatiale. Elle part souvent de l'arrivée et remonte vers le départ. Les bateaux savent ainsi où attendre l'astronaute."
},
{
"t": "Placer un satellite au bon endroit",
"x": "Tom veut lancer une pomme depuis un manège pour qu'elle passe juste au-dessus de la boulangerie. Il doit viser en tenant compte du manège qui tourne. Le rapport de 1960 fait ce calcul pour un satellite, avec la Terre qui tourne dessous."
},
{
"t": "La vérification pour John Glenn",
"x": "Sam le banquier reçoit une nouvelle machine à compter. Avant de lui confier toutes les économies du village, il recompte à la main. Katherine a fait cela avec l'ordinateur de la NASA. Ses résultats et ceux de la machine concordaient."
}
],
"r": "Face à la ségrégation, elle a posé des questions et demandé à entrer dans les réunions réservées aux hommes. Veuve avec trois filles, elle a gardé son poste. Ses calculs justes ont imposé sa place.",
"l": "À ta prochaine réunion ou conversation importante, prépare une question précise et pose-la, même si personne ne t'y invite.",
"m": "Dans le film « Les Figures de l'ombre », elle court loin pour aller aux toilettes réservées aux Noirs. Cela vient plutôt de Mary Jackson. Katherine utilisait les plus proches. La ségrégation, elle, était bien réelle.",
"u": [
"https://www.nasa.gov/centers-and-facilities/langley/katherine-johnson-biography/",
"https://ntrs.nasa.gov/citations/19980227091"
]
},
{
"n": "Srinivasa Ramanujan",
"d": "Né le 22 décembre 1887 à Erode (Inde), mort le 26 avril 1920 à Chetput, quartier de Madras (Inde). Certaines biographies indiquent plutôt Kumbakonam",
"p": "Un mathématicien indien qui a appris presque seul et trouvé des milliers de formules étonnantes.",
"e": [
{
"a": "1887 à 1903",
"x": "Srinivasa naît dans une famille pauvre du sud de l'Inde. Vers 15 ans, il emprunte un gros livre rempli de formules sans vraies explications. Il les redémontre seul."
},
{
"a": "1904 à 1907",
"x": "Il obtient une bourse, mais ne travaille que les mathématiques. Il échoue ailleurs et perd sa bourse. Il rate encore ses examens en 1906 et 1907. Il n'aura pas ce diplôme."
},
{
"a": "1909 à 1912",
"x": "Il se marie, sans argent ni métier stable. Il montre ses cahiers pour trouver un soutien. En mars 1912, il devient employé aux comptes du port de Madras."
},
{
"a": "1913",
"x": "Deux savants anglais ne l'ont pas aidé. Le 16 janvier, il écrit à G. H. Hardy, à Cambridge. Hardy étudie ses formules, comprend leur valeur et lui répond."
},
{
"a": "1914 à 1917",
"x": "Il rejoint Cambridge en avril 1914. Il travaille avec Hardy pendant la guerre. Loin des siens, il trouve mal la nourriture végétarienne qu'il respecte. Il tombe gravement malade."
},
{
"a": "1918",
"x": "Il est élu à la Royal Society, la grande assemblée des savants britanniques. Il devient aussi le premier Indien membre du Trinity College. Il passe pourtant de longs mois en soins."
},
{
"a": "1919 à 1920",
"x": "Il rentre en Inde très affaibli. En janvier 1920, il envoie encore de nouvelles idées à Hardy. Il meurt le 26 avril, à 32 ans seulement."
},
{
"a": "1976",
"x": "Le mathématicien George Andrews retrouve à Cambridge des pages oubliées de sa dernière année. On les appelle le « carnet perdu ». Des chercheurs les étudient encore."
}
],
"o": [
{
"t": "Compter les partages d'un nombre",
"x": "Léa a 4 pains identiques. Combien de façons de les ranger en tas ? 4, ou 3 et 1, ou 2 et 2, ou 2, 1 et 1, ou quatre tas de 1. Cela fait 5. Pour 200 pains, c'est gigantesque. Hardy et Ramanujan ont trouvé une formule très précise."
},
{
"t": "Le nombre 1729",
"x": "Hardy arrive à l'hôpital dans le taxi 1729 et trouve ce nombre banal. Ramanujan le corrige. Construis deux gros cubes de sucre, de côtés 1 et 12, ou bien 9 et 10. Tu utilises 1729 morceaux chaque fois. C'est le plus petit nombre ainsi."
},
{
"t": "Les fausses fonctions thêta",
"x": "Une pièce imitée ressemble à la vraie, mais sonne un peu différemment. Dans sa dernière lettre à Hardy, Ramanujan décrit des formules qui imitent des formules connues, sans en être. Il a fallu plus de quatre-vingts ans pour bien comprendre pourquoi."
}
],
"r": "Sans diplôme et pauvre, il a continué à remplir ses cahiers. Il a écrit à plusieurs savants malgré les refus ou le silence. Malade, il a travaillé jusqu'à ses derniers mois.",
"l": "Montre ton travail aujourd'hui à une personne compétente. Écris un message court avec un exemple concret. Sans réponse, écris à une deuxième personne.",
"m": "On dit que ses formules étaient toujours justes. Faux : certaines, sur les nombres premiers, étaient erronées. Hardy l'a aidé à bâtir des preuves solides. Son talent était immense, pas magique.",
"u": [
"https://mathshistory.st-andrews.ac.uk/Biographies/Ramanujan/",
"https://www.imsc.res.in/~rao/ramanujan/newnow/ramtohardy1741913.htm"
]
}
];
