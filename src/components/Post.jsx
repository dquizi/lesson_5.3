import { useState } from 'react';
import styles from '../App.module.css';
import { ref, set, remove } from 'firebase/database';
import { db } from '../../src/firebase';

export const Post = ({ id, name, description }) => {
	const [isUpdate, setIsUpdate] = useState(false);
	const [isDelete, setIsDelete] = useState(false);
	const [updateValue, setUpdateValue] = useState(name);

	const onDelete = async () => {
		setIsDelete(true);
		try {
			const deleteFB = ref(db, `todosTable/${id}`);
			await remove(deleteFB);
		} catch (error) {
			console.error('Ошибка удаления: ', error);
		} finally {
			setIsDelete(false);
		}
	};

	const handleUpdate = () => {
		setIsUpdate((prev) => !prev);
	};

	const onUpdate = (id) => {
		setIsUpdate(true);
		const todo = ref(db, `todosTable/${id}`);

		set(todo, { name: updateValue, description: description || '' })
			.then((response) => {
				console.log('Todo обновлено. Ответ сервера: ', response);
			})
			.catch(error => {
				console.error(error);
			})
			.finally(() => {
				setIsUpdate(false);
			});
	};

	return (
		<li style={isDelete ? { backgroundColor: 'red' } : { backgroundColor: 'inherit' }} className={styles.todoItem} data-id={id}>
			{isUpdate ? (
				<div>
					<input type="text" value={updateValue} onChange={(e) => setUpdateValue(e.target.value)} />
				</div>
			) : (
				<span className={styles.todoId}>{id}</span>
			)}
			<button onClick={isUpdate ? onUpdate.bind(null, id, { name: updateValue }) : handleUpdate} className={styles.update}>Обновить</button>
			<span className={styles.todoText}>{name} - {description}</span>
			<button className={styles.delete} onClick={onDelete} disabled={isDelete}>Удалить</button>
		</li >
	)
};
