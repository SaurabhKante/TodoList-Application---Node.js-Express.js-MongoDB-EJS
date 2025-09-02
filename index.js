import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';


const app = express();
app.set('view engine', 'ejs');
const port = 3000;

const itemsSchema = {
  name: String,
};

const Item = mongoose.model('Item', itemsSchema);

const item1 = new Item({
  name: 'Welcome to your todoList',
});

const item2 = new Item({
  name: 'Hit the + button to add new button',
});

const item3 = new Item({
  name: 'Delete the task after completion',
});

const Home = mongoose.model('Home', itemsSchema);
const Work = mongoose.model('Work', itemsSchema);

async function initializeDatabase() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/todoListDB', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Database initialization successful.');
  } catch (err) {
    console.error('Error initializing the database:', err);
  }
}

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

app.get('/', async (req, res) => {
  try {
    const items = await Item.find({});
    if (items.length === 0) {
      const defaultItems = [item1, item2, item3];
      await Item.insertMany(defaultItems);
      res.redirect('/');
    } else {
      const tasks = items.map((item) => item);
      res.render('index.ejs', {listTitle:"Today", tasks });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});


app.get('/Home', async (req, res) => {
  try {
    const homes = await Home.find({});
    if (homes.length === 0) {
      const defaultItems = [item1, item2, item3];
      await Home.insertMany(defaultItems);
      res.redirect('/Home');
    } else {
      const tasks = homes.map((item) => item);
      res.render('index.ejs', {listTitle:"Home", tasks });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});


app.get('/Work', async (req, res) => {
  try {
    const works = await Work.find({});
    if (works.length === 0) {
      const defaultItems = [item1, item2, item3];
      await Work.insertMany(defaultItems);
      res.redirect('/Work');
    } else {
      const tasks = works.map((item) => item);
      res.render('index.ejs', {listTitle:"Work", tasks });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});

app.post('/add', async (req, res) => {
  const taskName = req.body.taskText;
  const listName= req.body.listName;
  
  try {
    if (listName==="Today") {
      const newTask = new Item({
        name: taskName,
      });
      await newTask.save();
      res.redirect('/');
    }else if(listName==="Home"){
      const newTask = new Home({
        name: taskName,
      });
      await newTask.save();
      res.redirect('/Home');
    }else if(listName==="Work"){
      const newTask = new Work({
        name: taskName,
      });
      await newTask.save();
      res.redirect('/Work');
    }
    
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});


app.post('/delete', async (req, res) => {
  const taskId = req.body.taskId;
  const listName= req.body.listName;
  try {
    if (listName==="Today") {
      await Item.findByIdAndRemove(taskId);
      res.redirect('/');
    }else if(listName==="Home"){
      await Home.findByIdAndRemove(taskId);
      res.redirect('/Home');
    }else if(listName==="Work"){
      await Work.findByIdAndRemove(taskId);
      res.redirect('/Work');
    }
    
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});


(async () => {
  await initializeDatabase();
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
})();
