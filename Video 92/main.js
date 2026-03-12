const express = require('express')
const app = express()
const hostname = '127.0.0.1';
const port = 3000

//  Look phle humne templates name ka folder bna kr usme index.html bnaya tha aur hume ye error aaya tha 
// Error: Cannot find module 'html'
// so abhi hum ejs use kr rhe hai to hume index.html ko index.ejs ke name se save krna pdega 
// aur sath me templates ko views se rename krna pdega

app.set('view engine', 'ejs');

// https://github.com/mde/ejs/wiki/Using-EJS-with-Express

app.get('/', (req, res) => {
    //   res.send('Hello World!')
    //   res.sendFile("templates/index.html", {root:__dirname})

    let siteName = "Adidas"
    let searchText = "Search Now"

    let arr = [18, 7, 45 , "Sam D2"]
    // res.sendFile("templates/index.html", { root: __dirname })
    // res.render("index", { siteName: siteName, searchText: searchText, arr })

    // index is changed to index1 because later we discussed the concept of includes in ejs so i created new ejs file with no navbar
    res.render("index1", { siteName: siteName, searchText: searchText, arr })
})

// <%= variable_name %> iska use kr ke jum ejs ko bta skte hai ki hume variable ke under ki value chahiye naki varieble literal
// Exa <%= siteName %> 

app.get('/blog/:slug', (req, res) => {
    //   res.send('Hello World!')
    //   res.sendFile("templates/index.html", {root:__dirname})

    let blogTitle = "Adidas why and when?"
    let blogContent = "Its a very good brand"
    // res.sendFile("templates/blogpost.html", { root: __dirname })
    res.render("blogpost", { blogTitle: blogTitle, blogContent: blogContent })
})

app.listen(port, () => {
    console.log(`Server running at http://${hostname}:${port}/`)
})
