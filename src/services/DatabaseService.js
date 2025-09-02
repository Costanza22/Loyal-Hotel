// Serviço de banco de dados local para hóspedes
class DatabaseService {
  constructor() {
    this.storageKey = 'hotel_database';
    this.initializeDatabase();
  }

  // Inicializar banco de dados com dados de exemplo
  initializeDatabase() {
    const existingData = localStorage.getItem(this.storageKey);
    if (!existingData) {
      const initialData = {
        hospedes: [
          {
            id: 1,
            nome: 'João Silva',
            email: 'joao@email.com',
            senha: '123456', // Em produção, isso seria hash
            cpf: '123.456.789-00',
            telefone: '(11) 99999-9999',
            endereco: 'Rua das Flores, 123',
            cidade: 'São Paulo',
            estado: 'SP',
            dataNascimento: '1985-05-15',
            dataCadastro: new Date().toISOString(),
            status: 'ativo',
            tipo: 'hospede'
          },
          {
            id: 2,
            nome: 'Maria Santos',
            email: 'maria@email.com',
            senha: '123456',
            cpf: '987.654.321-00',
            telefone: '(11) 88888-8888',
            endereco: 'Av. Paulista, 456',
            cidade: 'São Paulo',
            estado: 'SP',
            dataNascimento: '1990-08-22',
            dataCadastro: new Date().toISOString(),
            status: 'ativo',
            tipo: 'hospede'
          },
          {
            id: 3,
            nome: 'Paula Fonseca',
            email: 'paula.fonseca@email.com',
            senha: '123456',
            cpf: '456.789.123-00',
            telefone: '(21) 98765-4321',
            endereco: 'Rua das Palmeiras, 789',
            cidade: 'Rio de Janeiro',
            estado: 'RJ',
            dataNascimento: '1988-12-03',
            dataCadastro: new Date().toISOString(),
            status: 'ativo',
            tipo: 'hospede'
          }
        ],
        reservas: [],
        quartos: [],
        proximoId: 4
      };
      localStorage.setItem(this.storageKey, JSON.stringify(initialData));
    } else {
      // Verificar se Paula Fonseca existe e adicionar se necessário
      this.ensurePaulaFonsecaExists();
    }
  }

  // Garantir que Paula Fonseca existe no banco
  ensurePaulaFonsecaExists() {
    const data = this.getData();
    if (data && data.hospedes) {
      const paulaExists = data.hospedes.find(h => h.email === 'paula.fonseca@email.com');
      
      if (!paulaExists) {
        const paulaFonseca = {
          id: data.proximoId++,
          nome: 'Paula Fonseca',
          email: 'paula.fonseca@email.com',
          senha: '123456',
          cpf: '456.789.123-00',
          telefone: '(21) 98765-4321',
          endereco: 'Rua das Palmeiras, 789',
          cidade: 'Rio de Janeiro',
          estado: 'RJ',
          dataNascimento: '1988-12-03',
          dataCadastro: new Date().toISOString(),
          status: 'ativo',
          tipo: 'hospede'
        };
        
        data.hospedes.push(paulaFonseca);
        this.saveData(data);
        console.log('Paula Fonseca adicionada ao banco de dados!');
      }
    }
  }

  // Obter todos os dados
  getData() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : null;
  }

  // Salvar dados
  saveData(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  // HÓSPEDES
  getAllHospedes() {
    const data = this.getData();
    return data ? data.hospedes : [];
  }

  getHospedeById(id) {
    const hospedes = this.getAllHospedes();
    return hospedes.find(h => h.id === parseInt(id));
  }

  getHospedeByEmail(email) {
    const hospedes = this.getAllHospedes();
    return hospedes.find(h => h.email === email);
  }

  createHospede(hospedeData) {
    const data = this.getData();
    const novoHospede = {
      id: data.proximoId++,
      ...hospedeData,
      dataCadastro: new Date().toISOString(),
      status: 'ativo',
      tipo: 'hospede'
    };
    
    data.hospedes.push(novoHospede);
    this.saveData(data);
    return novoHospede;
  }

  updateHospede(id, updateData) {
    const data = this.getData();
    const index = data.hospedes.findIndex(h => h.id === parseInt(id));
    
    if (index !== -1) {
      data.hospedes[index] = { ...data.hospedes[index], ...updateData };
      this.saveData(data);
      return data.hospedes[index];
    }
    return null;
  }

  deleteHospede(id) {
    const data = this.getData();
    data.hospedes = data.hospedes.filter(h => h.id !== parseInt(id));
    this.saveData(data);
    return true;
  }

  // AUTENTICAÇÃO
  authenticateUser(email, senha) {
    const hospede = this.getHospedeByEmail(email);
    if (hospede && hospede.senha === senha && hospede.status === 'ativo') {
      return hospede;
    }
    return null;
  }

  // RESERVAS
  getAllReservas() {
    const data = this.getData();
    return data ? data.reservas : [];
  }

  createReserva(reservaData) {
    const data = this.getData();
    const novaReserva = {
      id: data.proximoId++,
      ...reservaData,
      dataCriacao: new Date().toISOString(),
      status: 'pendente'
    };
    
    data.reservas.push(novaReserva);
    this.saveData(data);
    return novaReserva;
  }

  // QUARTOS
  getAllQuartos() {
    const data = this.getData();
    if (!data.quartos || data.quartos.length === 0) {
      // Inicializar quartos se não existirem
      const quartosIniciais = [
        { id: 1, numero: '101', tipo: 'Simples', preco: 150, status: 'disponivel' },
        { id: 2, numero: '102', tipo: 'Simples', preco: 150, status: 'disponivel' },
        { id: 3, numero: '201', tipo: 'Duplo', preco: 250, status: 'disponivel' },
        { id: 4, numero: '202', tipo: 'Duplo', preco: 250, status: 'disponivel' },
        { id: 5, numero: '301', tipo: 'Suite', preco: 400, status: 'disponivel' },
        { id: 6, numero: '302', tipo: 'Suite', preco: 400, status: 'disponivel' }
      ];
      data.quartos = quartosIniciais;
      this.saveData(data);
    }
    return data.quartos;
  }

  // ESTATÍSTICAS
  getEstatisticas() {
    const hospedes = this.getAllHospedes();
    const reservas = this.getAllReservas();
    const quartos = this.getAllQuartos();

    return {
      totalHospedes: hospedes.length,
      hospedesAtivos: hospedes.filter(h => h.status === 'ativo').length,
      totalReservas: reservas.length,
      reservasPendentes: reservas.filter(r => r.status === 'pendente').length,
      totalQuartos: quartos.length,
      quartosDisponiveis: quartos.filter(q => q.status === 'disponivel').length
    };
  }

  // BACKUP E RESTAURAÇÃO
  exportData() {
    return this.getData();
  }

  importData(data) {
    this.saveData(data);
  }

  // Limpar banco de dados (para testes)
  clearDatabase() {
    localStorage.removeItem(this.storageKey);
    this.initializeDatabase();
  }

  // Forçar adição da Paula Fonseca (método público)
  addPaulaFonseca() {
    this.ensurePaulaFonsecaExists();
    return this.getAllHospedes();
  }

  // Criar reserva de suite para Paula Fonseca
  createReservaPaulaFonseca() {
    this.ensurePaulaFonsecaExists();
    
    const paula = this.getHospedeByEmail('paula.fonseca@email.com');
    if (!paula) return null;

    // Verificar se ela já tem uma reserva
    const reservas = this.getAllReservas();
    const reservaExistente = reservas.find(r => r.hospedeId === paula.id);
    
    if (reservaExistente) {
      console.log('Paula Fonseca já possui uma reserva');
      return reservaExistente;
    }

    // Criar nova reserva de suite
    const hoje = new Date();
    const checkin = new Date(hoje);
    checkin.setDate(hoje.getDate() + 1); // Check-in amanhã
    
    const checkout = new Date(checkin);
    checkout.setDate(checkin.getDate() + 3); // 3 noites

    const reservaData = {
      hospedeId: paula.id,
      hospedeNome: paula.nome,
      quartoId: 5, // Suite 301
      quartoNumero: '301',
      quartoTipo: 'Suite',
      dataCheckin: checkin.toISOString().split('T')[0],
      dataCheckout: checkout.toISOString().split('T')[0],
      valorDiaria: 400,
      valorTotal: 1200, // 3 noites x R$ 400
      status: 'confirmada',
      observacoes: 'Reserva VIP - Hóspede especial',
      formaPagamento: 'Cartão de Crédito'
    };

    const novaReserva = this.createReserva(reservaData);
    console.log('Reserva de suite criada para Paula Fonseca!');
    return novaReserva;
  }
}

// Instância singleton
const databaseService = new DatabaseService();
export default databaseService;
