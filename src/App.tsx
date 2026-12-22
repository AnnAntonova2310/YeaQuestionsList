import './App.css';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { QuestionsPage } from './pages/QuestionsPage/QuestionsPage';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <QuestionsPage />
      </main>
      <Footer />
    </div>
  );
}

export default App;
