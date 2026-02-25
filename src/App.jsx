import { useState } from 'react';
import styles from './App.module.css';
import { Post } from './components/Post';
import { useData } from './useData';
import { useDebounce } from "@uidotdev/usehooks";
import { ref, push } from 'firebase/database';
import { db } from '../src/firebase';

function App() {
	const [order, setOrder] = useState('asc');
	// const [isLoading, setIsLoading] = useState(false);

	const handleOrder = () => {
		setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
	};

	const [searchValue, setSearchValue] = useState('');
	const [debounceInput, setDebounceInput] = useState('');

	const { todos, isLoading, error, updateTodo } = useData();
	const [descriptionValue, setDescriptionValue] = useState(null);
	const [textValue, setTextValue] = useState('');

	const todosDbRef = ref(db, 'todosTable');

	const onSubmit = (event) => {
		event.preventDefault();
		push(todosDbRef, {
			name: textValue,
			description: descriptionValue,
		})
			.then((response) => {
				console.log('Todo добавлено. Ответ сервера: ', response);
			})
			.catch(error => {
				console.error(error);
			})
			.finally(() => {
				setTextValue('');
				setDescriptionValue('');
			});
	};

	// клиентский поиск
	const filterTodos = (searchTerm) => {
		if (!searchTerm.trim()) {
			return todos;
		}

		const filteredEntries = Object.entries(todos).filter((entry) => {
			const todo = entry[1]; // берём объект задачи
			const nameMatch = todo.name?.toLowerCase().includes(searchTerm);
			const descriptionMatch = todo.description?.toLowerCase().includes(searchTerm);
			return nameMatch || descriptionMatch;
		});

		return Object.fromEntries(filteredEntries);
	};

	const debouncedSearch = useDebounce(debounceInput, 500);
	const handleDebounce = (event) => {
		setDebounceInput(event.target.value);
	};

	const activeSearchTerm = () => {
		return searchValue || debouncedSearch;
	};

	const activeTerm = activeSearchTerm();
	const activeFilteredTodos = filterTodos(activeTerm);

	const getSortedTodos = (todos, order) => {
		const todosArray = Object.entries(todos);
		const sortedTodosArray = todosArray.sort((a, b) => {
			if (order === 'asc') {
				return a[1].name.localeCompare(b[1].name);
			}
			if (order === 'desc') {
				return b[1].name.localeCompare(a[1].name);
			}
		});
		return sortedTodosArray;
	};

	const sortedAndFilteredTodos = getSortedTodos(activeFilteredTodos, order);

	if (isLoading) {
		return <h1>...Загрузка</h1>
	}

	if (error) {
		return <h1 className={styles.error}>{error}</h1>
	}

	return (
		<div className={styles.root}>
			<>
				<h1 className={styles.title}>Список дел</h1>
				<ul className={styles.todoList}>
					{sortedAndFilteredTodos.map(([id, { name, description }]) => (
						<Post key={id} id={id} name={name} description={description} updateTodo={updateTodo} />
					))}
					<p className={styles.tac}>Создать Задачу</p>
					<form onSubmit={onSubmit} className={styles['form-create']}>
						<input type="text" name="text" value={textValue} placeholder="Название" onChange={(e) => setTextValue(e.target.value)} />
						<textarea type="text" name="text" value={descriptionValue} placeholder="Описание" onChange={(e) => setDescriptionValue(e.target.value)} ></textarea>
						<button type="submit" className={styles.button} disabled={isLoading}>Создать</button>
					</form>
				</ul>
				<button className={styles.button} onClick={handleOrder}>Сортировка по имени</button>
				<div className={styles.wrap} >
					<span className={styles.tac}>Поиск</span>
					<input type="text" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
				</div>
				<div className={styles.wrap} >
					<span className={styles.tac}>Продвинутый поиск</span>
					<input type="text" className={styles['search-input']} value={debounceInput} onChange={handleDebounce} />
				</div>
			</>
		</div>
	);
}

export default App
