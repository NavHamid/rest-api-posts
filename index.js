const express = require('express');
const app = express();
const PORT = 8080;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(express.static(path.join(__dirname, 'public')));

let posts = [
  {
    id: uuidv4(),
    username: 'space college',
    content: 'hello world',
  },
  {
    id: uuidv4(),
    username: 'hamid',
    content: 'hard working is the key to success',
  },
  {
    id: uuidv4(),
    username: 'tegerface',
    content: 'i am a software engineer',
  },
];

app.get('/posts/new', (req, res) => {
  res.render('new.ejs');
});

app.post('/post', (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });
  res.redirect('/posts');
});

app.get('/posts/:id', (req, res) => {
  let { id } = req.params;
  let post = posts.find(post => post.id === id);
  res.render('show.ejs', { post });
  // res.send(post);
});

app.patch('/posts/:id', (req, res) => {
   let { id } = req.params;
   let newContent = req.body.content;
   console.log(newContent)
   let post = posts.find(post => post.id === id);
   post.content = newContent;
   console.log(newContent)

  res.redirect('/posts');
});


app.delete('/posts/:id', (req, res) => {
  let { id } = req.params;
   posts = posts.filter(post => post.id !== id);
  res.redirect('/posts'); 
})


app.get("/posts/:id/edit", (req, res) => {
  let {id} = req.params;
  let post = posts.find(post => post.id === id);
  res.render('edit.ejs', {post});
})

app.get('/posts', (req, res) => {
  res.render('index', { posts });
});

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
