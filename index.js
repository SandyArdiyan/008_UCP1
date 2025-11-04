const express = require('express');
const app = express();
const db = require('./models');
const films = require('./models/film')(db.sequelize, db.Sequelize.DataTypes);
const PORT = 3000;
app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));

app.listen(PORT, () => {
  console.log('server started on port 3000');
})

db.sequelize.sync()
.then(() => {
  app.listen(3000, () => {
    console.log('Server started');
  });
})

.catch((err) => {
  console.log(err);
});


app.post('/films', async (req, res) => {
  const data = req.body;
  try {
    const Film = await db.films.create(data);
    res.status(201).send(Film); // 201 = Created
  } catch (err) {
    res.status(500).send({ message: 'Gagal membuat Film', error: err.message });
  }
});

app.get('/films', async (req, res) => {
  try {
    const films = await db.film.findAll();
    res.send(films);
  } catch (err) {
    res.status(500).send({ message: 'Gagal mengambil data', error: err.message });
  }
});

app.get('/films/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const films = await db.films.findByPk(id);

    if (!films) {
      return res.status(404).send({ message: 'Films tidak di temukan' });
    }
    res.send(films);
  } catch (err) {
    res.status(500).send({ message: 'Gagal mengambil data', error: err.message });
  }
});


// 4. Rute untuk meng-update Komik berdasarkan ID
app.put('/films/:id', async (req, res) => {
  const id = req.params.id;
  const data = req.body; 

  try {
    const films = await db.films.findByPk(id);

    if (!films) {
      return res.status(404).send({ message: 'films tidak di temukan' });
    }
    
    await films.update(data);
    res.send(films); // Kirim data yang sudah di-update

  } catch (err) {
    res.status(500).send({ message: 'Gagal meng-update Films', error: err.message });
  }
});


app.delete('/films/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const films = await db.films.findByPk(id);
    
    if (!films) {
      return res.status(404).send({ message: 'Films tidak di temukan' });
    }

    await films.destroy();
    res.send({ message: 'films berhasil di hapus' });
  } catch (err) {
    res.status(500).send({ message: 'Gagal menghapus films', error: err.message });
  }
});