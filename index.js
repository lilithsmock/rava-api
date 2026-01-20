const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let projects = [
  { id: 1, name: 'Projeto RAVA', status: 'continuidade_viva', updatedAt: new Date() }
];

app.get('/api/status', (req, res) => {
  res.json({
    system: 'active',
    mode: 'continuidade_viva',
    projects_active: projects.length
  });
});

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.get('/api/projects/:id/live', (req, res) => {
  const project = projects.find(p => p.id == req.params.id);
  if (!project) return res.status(404).json({ error: 'Projeto não encontrado' });

  res.json({
    state: project.status,
    updatedAt: project.updatedAt
  });
});

app.post('/api/projects/:id/evolve', (req, res) => {
  const project = projects.find(p => p.id == req.params.id);
  if (!project) return res.status(404).json({ error: 'Projeto não encontrado' });

  project.updatedAt = new Date();
  res.json({ message: 'Projeto evoluído', project });
});

app.listen(PORT, () => {
  console.log(`RAVA API rodando na porta ${PORT}`);
});
