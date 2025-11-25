const http = require('http');
const { Server } = require('socket.io');

const server = http.createServer();
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// Função que gera dados aleatórios para o jogador
function gerarDados() {
  return {
    bpm: Math.floor(Math.random() * (190 - 60 + 1)) + 60,
    velocidade: (Math.random() * 30).toFixed(2),
    posicao: {
      x: (Math.random() * 100).toFixed(2),
      y: (Math.random() * 100).toFixed(2)
    }
  };
}

// Quando um cliente conecta
io.on('connection', socket => {
  console.log('Cliente conectado:', socket.id);

  // Cliente escolhe o jogador (room)
  socket.on('entrarJogador', jogadorId => {
    socket.join(jogadorId);
    console.log(`Cliente entrou na room ${jogadorId}`);
  });
});

// Simula atualização dos sensores a cada 1s
setInterval(() => {
  const jogadores = ['jogador1', 'jogador2', 'jogador3'];

  jogadores.forEach(jogador => {
    const dados = gerarDados();
    io.to(jogador).emit('dadosSensor', { jogador, ...dados });
  });

}, 1000);

server.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
