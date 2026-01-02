import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { dogAdded, dogRemoved } from './features/dogs/dogsSlice'

import s from './App.module.css'

export function App() {
	const dogs = useSelector(state => state.dogs.dogs)

	const dispatch = useDispatch()

	const [name, setName] = useState('')
	const [age, setAge] = useState('')

	function handleSubmit(e) {
		e.preventDefault()
		dispatch(dogAdded({ name, age }))
		setName('')
		setAge('')
	}

	return (
		<div className={s.root}>
			<form onSubmit={handleSubmit}>
				<label htmlFor='name'>Name: </label>
				<input
					type='text'
					name='name'
					onChange={e => setName(e.target.value)}
					value={name}
					required
				/>

				<label htmlFor='age'>Age: </label>
				<input
					type='text'
					name='age'
					onChange={e => setAge(e.target.value)}
					value={age}
					required
				/>

				<button type='submit'>Save</button>
			</form>

			<ul className={s.list}>
				{dogs.map(dog => (
					<div className={s.item} key={dog.name}>
						<p>{dog.name}</p>
						<p>{dog.age}</p>
						<button
							onClick={() => dispatch(dogRemoved(dog.id))}
							className={s.delete}
						>
							Delete
						</button>
					</div>
				))}
			</ul>
		</div>
	)
}
