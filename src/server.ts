import express, {Request} from 'express'
import 'reflect-metadata'

const app = express()

app.use(express.json())

const PORT = 3000

app.get('/hello/:id', (req, res) => {
  const headers = 'Received a request header ->' + req.headers['user-agent'] + '\n'
  const query = 'Received a request at Query (name) ->' + req.query.name + '\n'
  const params = 'Received a request at Params (id)->' + req.params.id + '\n'

  res.status(200).json({headers, query, params})
})

app.post('/hello', (req, res) => {
  const {horario} = req.body as {horario: string}
  const headers = 'Received a request header ->' + req.headers['user-agent'] + '\n'
  const body = 'Received a POST request at body id ->' + horario
  
  res.status(201).json({headers, body})
})


// Como jogador, quero me cadastrar na plataforma.
app.post('/jogadores', (req, res) => {

  const { nome, sexo, idade, nivel } = req.body;

  res.status(201).json({
    id: 1,
    nome,
    sexo,
    idade,
    nivel
  })
})

//Como jogador, quero consultar minhas informações.

app.get('/jogadores/:id', (req, res) => {
  const id = req.params.id;

  res.status(200).json({
    "id": `${id}`,
    "nome": "Lucão",
    "sexo": "Masculino",
    "idade": 25,
    "nivel": "Profissional"
  })
})

//Como jogador, quero atualizar minhas informações.

app.put('/jogadores/:id', (req, res) => {

  const id = req.params.id;
  const { nome, sexo, idade, nivel } = req.body;

  res.status(200).json({
    id,
    nome,
    sexo,
    idade,
    nivel
  })
})

app.delete('/jogadores/:id', (req, res) => {
  const id = req.params.id;

  res.status(204).json({
    mensagem: `Jogador ${id} removido com sucesso.`,
  });
})


//Como jogador, quero criar partidas
app.post('/partidas', (req, res) => {

  const { local, data, tipo, categoria } = req.body;

  res.status(201).json({
    id: 1,
    local,
    data,
    tipo,
    categoria,
    status:'nova'
  })
})

//Partidas
app.get('/partidas', (req, res) => {
  
  //parametros da pesquisa
  const { status, categoria, tipo, local } = req.query;

  const partidas = [
    { id: 1, local: "Arena The Beach", data: "20/09/2025 19:00", tipo: "mista", categoria: "Profissional", status: "nova" },
    { id: 2, local: "Ginásio Carlos Jansen", data: "22/09/2025 18:00", tipo: "masculina", categoria: "Amador", status: "em adesão" },
    { id: 3, local: "Quadra IFPI", data: "25/09/2025 17:00", tipo: "feminina", categoria: "Profissional", status: "realizada" },
  ];

  let filtradas = partidas;

  if (status) {
    filtradas = filtradas.filter(p => p.status.toLowerCase() === String(status).toLowerCase());
  }
  if (categoria) {
    filtradas = filtradas.filter(p => p.categoria.toLowerCase() === String(categoria).toLowerCase());
  }
  if (tipo) {
    filtradas = filtradas.filter(p => p.tipo.toLowerCase() === String(tipo).toLowerCase());
  }
  if (local) {
    filtradas = filtradas.filter(p => p.local.toLowerCase().includes(String(local).toLowerCase()));
  }
  
  res.status(200).json(filtradas);
})


//Partida pelo id
app.get('/partidas/:id', (req, res) => {
  const id = req.params.id;

  res.status(200).json({
    "id": `${id}`,
    "local": "Arena The Beach",
    "data": "20/09/2025 19:00",
    "tipo": "mista",
    "categoria": "Profissional",
    "status": "nova"
  })

})

//gerenciar partidas 
app.patch('/partidas/:id', (req, res) => {
  const id = req.params.id;
  const atualizacoes = req.body;

  res.status(200).json({
    mensagem: `Jogador ${id} atualizado com sucesso.`,
    atualizacoes})
})

app.delete('/partidas/:id', (req, res) => {
  const id = req.params.id;

  res.status(204).json({
    mensagem: `Partida ${id} excluida com sucesso.`,
  });
})

app.post('/partidas/:id/adesoes', (req, res) => {
  const { id } = req.params;
  const { jogadorId } = req.body;

  res.status(201).json({
    mensagem: `Pedido de adesão do jogador ${jogadorId} enviado para partida ${id}.`,
  });
})

app.get('/partidas/:id/adesoes', (req, res) => {
  const { id } = req.params;

  res.status(200).json({mensagem: `Adesões da partida ${id} `});
})

app.patch('/partidas/:id/adesoes/:idjogador', (req, res) => {
  const { id, idjogador } = req.params;
  const { status } = req.body;

  res.status(200).json({
    mensagem: `Jogador ${idjogador} foi ${status} na partida ${id}.`,
  });

})

app.delete('/partidas/:id/adesoes/:idjogador', (req, res) => {
  const { id, idjogador } = req.params;

  res.status(204).json({
    mensagem: `Adesão do jogador ${idjogador} á partida ${id} excluida com sucesso.`,
  });
})

app.post('/partidas/:id/avaliacoes', (req, res) => {
  const { id } = req.params;
  const  nota = req.body;

  res.status(201).json({
    mensagem: `Partida ${id} avaliada com nota ${nota}.`,
    nota
  });
})

app.get('/partidas/:id/avaliacoes', (req, res) => {
  const { id } = req.params;

  res.status(200).json({mensagem: `Avaliações da partida ${id}`});
})

app.patch('/partidas/:id/avaliacoes/:idjogador', (req, res) => {
  const { id, idjogador} = req.params;
  const { nota } = req.body;

  res.status(200).json({
    mensagem: `Avaliação do jogador ${idjogador} para a partida ${id} atualizada para ${nota}.`,
  });

})

app.delete('/partidas/:id/avaliacoes/:idjogador', (req, res) => {
  const { id, idjogador } = req.params;

  res.status(204).json({
    mensagem: `Avaliação do jogador ${idjogador} para a partida ${id} excluida com sucesso.`,
  });
})

app.post('/partidas/:id/jogadores/:idjogador/avaliaçoes', (req, res) => {
  const { id, idjogador } = req.params;
  const { nota } = req.body;

  res.status(201).json({
    mensagem: `Jogador ${idjogador} avaliado na partida ${id} com nota ${nota}`,
  });
})

app.get('/partidas/:id/jogadores/:idjogador/avaliaçoes', (req, res) => {
  const { id, idjogador } = req.params;
  
  res.status(200).json({mensagem: `Avaliações do jogador ${idjogador} na partida ${id}`})
})


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
