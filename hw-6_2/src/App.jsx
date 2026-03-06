import { useQuery } from '@tanstack/react-query';

function App() {
  const fetchTodos = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    if (!response.ok) {
      throw new Error('Ошибка при загрузке данных');
    }
    return response.json();
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ['todos'],      
    queryFn: fetchTodos,      
  });

  if (isLoading) return <div>Загрузка...</div>;
  if (error) return <div>Произошла ошибка: {error.message}</div>;

  return (
    <div>
      <h1>Список дел</h1>
      <ul>
        {data.slice(0, 10).map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;