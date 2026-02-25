import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../src/firebase';

export const useData = () => {
	const [todos, setTodos] = useState({});
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const todosRef = ref(db, 'todosTable');
		return onValue(todosRef, (snapshot) => {
			const loadedTodos = snapshot.val() || {};
			setTodos(loadedTodos);
			setIsLoading(false);
		});
	}, []);

	return { todos, isLoading }
};
