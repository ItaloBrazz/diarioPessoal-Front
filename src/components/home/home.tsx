import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";
import axios from "axios";
import "./home.css";
import EntryList from "../entry/EntryList";
import EntryForm from "../entry/EntryForm";

interface Entry {
  id: number;
  conteudo: string;
  data: string;
  marcacoes: string[];
  criadoEm: string;
  atualizadoEm: string;
}

function Home() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState<{ id: number; email: string; nome: string } | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (user) {
      fetchEntries();
    }
  }, [user, selectedDate]);

  const getAuthHeaders = () => {
    const token = localStorage.getItem('access_token');
    return {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    };
  };

  const fetchEntries = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:3000/entry?data=${selectedDate}`,
        getAuthHeaders()
      );
      setEntries(response.data);
    } catch (error) {
      console.error('Erro ao buscar anotações:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEntry = async (entryData: { conteudo: string; data: string; marcacoes: string[] }) => {
    try {
      await axios.post(
        'http://localhost:3000/entry',
        entryData,
        getAuthHeaders()
      );
      setShowForm(false);
      fetchEntries();
    } catch (error) {
      console.error('Erro ao criar anotação:', error);
      alert('Erro ao criar anotação');
    }
  };

  const handleUpdateEntry = async (id: number, entryData: { conteudo?: string; data?: string; marcacoes?: string[] }) => {
    try {
      await axios.put(
        `http://localhost:3000/entry/${id}`,
        entryData,
        getAuthHeaders()
      );
      fetchEntries();
    } catch (error) {
      console.error('Erro ao atualizar anotação:', error);
      alert('Erro ao atualizar anotação');
    }
  };

  const handleDeleteEntry = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir esta anotação?')) {
      return;
    }
    try {
      await axios.delete(
        `http://localhost:3000/entry/${id}`,
        getAuthHeaders()
      );
      fetchEntries();
    } catch (error) {
      console.error('Erro ao excluir anotação:', error);
      alert('Erro ao excluir anotação');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <div className="home-header-content">
          <h1 className="home-title">Meu Diário Pessoal</h1>
          <div className="header-actions">
            <button onClick={toggleTheme} className="theme-toggle">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <div className="user-info">
              <span className="user-name">Olá, {user?.nome || 'Usuário'}!</span>
              <button onClick={handleLogout} className="logout-button">
                Sair
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="home-content">
        <div className="home-sidebar">
          <div className="date-selector">
            <label htmlFor="date-input">Data:</label>
            <input
              id="date-input"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="date-input"
            />
          </div>
          <button 
            onClick={() => setShowForm(!showForm)} 
            className="new-entry-button"
          >
            {showForm ? '✕ Cancelar' : '+ Nova Anotação'}
          </button>
        </div>

        <div className="home-main">
          {showForm && (
            <EntryForm
              onSubmit={handleCreateEntry}
              onCancel={() => setShowForm(false)}
              defaultDate={selectedDate}
            />
          )}
          
          <EntryList
            entries={entries}
            loading={loading}
            onUpdate={handleUpdateEntry}
            onDelete={handleDeleteEntry}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
