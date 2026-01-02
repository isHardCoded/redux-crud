import { createSlice } from '@reduxjs/toolkit'

const dogsSlice = createSlice({
	name: 'dogs',
	initialState: {
		dogs: [
			{
				id: 1,
				name: 'Oreo',
				age: 5,
			},
			{
				id: 2,
				name: 'Joey',
				age: 7,
			},
			{
				id: 3,
				name: 'Yazzy',
				age: 2,
			},
		],
	},
	reducers: {
		dogAdded(state, action) {
			state.dogs.push(action.payload)
		},
		dogUpdated(state, action) {
			const index = state.dogs.findIndex(dog => {
				return dog.id === action.payload.id
			})
			state.dogs.splice(index, 1, action.payload)
		},
		dogRemoved(state, action) {
			const index = state.dogs.findIndex(dog => {
				return dog.id === action.payload.id
			})
			state.dogs.splice(index, 1)
		},
	},
})

export const { dogAdded, dogUpdated, dogRemoved } = dogsSlice.actions
export default dogsSlice.reducer
