// Format: Nom|Yil|Janr kodi
// A Sarguzasht, F Fantastika, K Komediya, D Drama, M Multfilm, O Oilaviy,
// T Detektiv, H Tarixiy, R Triller, N Animatsiya
const RAW = `The Shawshank Redemption|1994|D
The Godfather|1972|D
The Godfather Part II|1974|D
12 Angry Men|1957|D
Schindler's List|1993|H
Forrest Gump|1994|D
One Flew Over the Cuckoo's Nest|1975|D
The Green Mile|1999|D
Casablanca|1942|D
Citizen Kane|1941|D
Lawrence of Arabia|1962|H
Amadeus|1984|H
Good Will Hunting|1997|D
A Beautiful Mind|2001|D
The Pianist|2002|H
American Beauty|1999|D
Rocky|1976|D
Raging Bull|1980|D
Taxi Driver|1976|D
There Will Be Blood|2007|D
Pulp Fiction|1994|R
Se7en|1995|T
The Silence of the Lambs|1991|R
Psycho|1960|R
Vertigo|1958|T
Rear Window|1954|T
The Shining|1980|R
Memento|2000|T
The Prestige|2006|T
The Sixth Sense|1999|R
No Country for Old Men|2007|R
The Departed|2006|T
Goodfellas|1990|D
Scarface|1983|D
Heat|1995|R
Fight Club|1999|R
Joker|2019|R
Whiplash|2014|D
Léon: The Professional|1994|R
Oldboy|2003|R
The Matrix|1999|F
Inception|2010|F
Interstellar|2014|F
Blade Runner|1982|F
Alien|1979|F
2001: A Space Odyssey|1968|F
Terminator 2: Judgment Day|1991|F
Back to the Future|1985|F
Star Wars: The Empire Strikes Back|1980|F
Avatar|2009|F
Dune|2021|F
Jurassic Park|1993|A
E.T. the Extra-Terrestrial|1982|O
Eternal Sunshine of the Spotless Mind|2004|F
A Clockwork Orange|1971|F
The Truman Show|1998|K
Pan's Labyrinth|2006|F
The Fellowship of the Ring|2001|A
The Return of the King|2003|A
Harry Potter and the Prisoner of Azkaban|2004|O
The Dark Knight|2008|A
Gladiator|2000|H
Saving Private Ryan|1998|H
Apocalypse Now|1979|H
Braveheart|1995|H
Raiders of the Lost Ark|1981|A
Jaws|1975|R
Die Hard|1988|A
Mad Max: Fury Road|2015|A
John Wick|2014|A
Kill Bill: Vol. 1|2003|A
Django Unchained|2012|A
Inglourious Basterds|2009|H
Seven Samurai|1954|H
Iron Man|2008|A
The Avengers|2012|A
Avengers: Endgame|2019|A
Titanic|1997|H
Oppenheimer|2023|H
City of God|2002|D
The Lion King|1994|M
Toy Story|1995|M
WALL-E|2008|M
Up|2009|M
Finding Nemo|2003|M
Shrek|2001|M
Coco|2017|M
Inside Out|2015|M
Spirited Away|2001|N
Your Name|2016|N
Life Is Beautiful|1997|D
Cinema Paradiso|1988|D
Amélie|2001|K
Parasite|2019|R
La La Land|2016|K
Groundhog Day|1993|K
Home Alone|1990|O
The Intouchables|2011|K
3 Idiots|2009|K
Dangal|2016|D`;

// Qo'shimcha ma'lumot (ixtiyoriy). Kalit = film nomi. Misol:
// "Inception": {rating:8.8, runtime:148, director:"Christopher Nolan", cast:["..."], desc:"...", poster:"posters/inception.jpg"}
const EXTRA = {};

const GENRES = ["A","F","K","D","M","O","T","H","R","N"];
const MOVIES = RAW.split("\n").map((l, i) => {
  const [title, year, g] = l.split("|");
  return Object.assign({ id: i + 1, title, year: +year, g, rating: null, runtime: null,
    director: null, cast: null, desc: null, poster: null }, EXTRA[title] || {});
});
