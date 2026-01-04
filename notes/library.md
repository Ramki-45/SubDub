# first we understand what the problem is what are the package is needed

- for backend we first we choose what tech can use
  ==> in this we use express

1.  first we create express environment
    -> npx express-generator --no-view --git ./

2.  next we install nodemon
    => npm install --save-dev nodemon

- we install nodemon globally in our project

3.  after we install nodemon we check package.json folder

- check --type:"module" are there
- add script inner dev:"nodemon app.js"

4.  next we install eslint
    => npx eslint --init

- ESLint = code quality + rule checker
- It checks your JavaScript code for:
  Bugs
  Bad practices
  Inconsistent style
  Unsafe patterns
  Think of ESLint as a strict senior developer watching your code 😄

=====> next create express server
=====> next config
_ we install dot env
=> npm install dotenv
_ It only loads .env → process.env
-------------write code in env.js --------
_than we add .env._.local in gitignore file
====> next create rotes folder
