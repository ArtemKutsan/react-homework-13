import './App.css';
import Filter from './components/Filter';
import UserList from './components/UserList';

function App() {
  return (
    <>
      <main>
        <h1 className="container">React Homework 13</h1>

        <section>
          <div className="container">
            <h2>
              Задача 1: Приложения для фильтрации списка пользователей с использованием React и
              Redux
            </h2>
            <Filter />
            <UserList />
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
