use('SigmaDatabase');

// Insert a few documents into the Course collection.
db.getCollection('Courses').insertMany([
  {
    "name": "Cricket Coaching",
    "price": 7000,
    "Trainer": "Sam D2"
  },
  {
    "name": "Football Coaching",
    "price": 7500,
    "Trainer": "Alex R1"
  },
  {
    "name": "Tennis Coaching",
    "price": 7200,
    "Trainer": "Jamie K9"
  },
  {
    "name": "Badminton Coaching",
    "price": 7000,
    "Trainer": "Chris M3"
  },
  {
    "name": "Basketball Coaching",
    "price": 6800,
    "Trainer": "Patel S7"
  },
  {
    "name": "Swimming Coaching",
    "price": 7600,
    "Trainer": "Nina L5"
  },
  {
    "name": "Hockey Coaching",
    "price": 7100,
    "Trainer": "Tariq J4"
  },
  {
    "name": "Table Tennis Coaching",
    "price": 6900,
    "Trainer": "Ravi B8"
  },
  {
    "name": "Volleyball Coaching",
    "price": 7300,
    "Trainer": "David G6"
  },
  {
    "name": "Athletics Coaching",
    "price": 7000,
    "Trainer": "Sam D2"
  }
]
);

// Print a message to the output window.
console.log(`Done Inserting Data !!!`);
