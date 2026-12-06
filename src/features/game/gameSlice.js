import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  started: false,
  coins: 0,
  blocks: [false, false, false, false, false],
  visited: [],
  openLevel: null,
}
const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    startGame(state) {
      state.started = true
    },
    resetGame() {
      return initialState
    },
    hitBlock(state, action) {
      const index = action.payload
      if (state.blocks[index]) {
        return
      }
      state.blocks[index] = true
      state.coins += 1
    },
    openLevel(state, action) {
      const level = action.payload
      state.openLevel = level
      if (!state.visited.includes(level)) {
        state.visited.push(level)
      }
    },
    closedLevel(state) {
      state.openLevel = null
    },
  },
})
export const { startGame, resetGame, hitBlock, openLevel, closedLevel } =
  gameSlice.actions
export default gameSlice.reducer
