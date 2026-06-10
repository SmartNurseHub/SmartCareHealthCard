/**
 * Simple in-memory state (V1.5 stable)
 */

const states = new Map();

function setState(userId, state) {
  states.set(userId, state);
}

function getState(userId) {
  return states.get(userId);
}

function clearState(userId) {
  states.delete(userId);
}

module.exports = {
  setState,
  getState,
  clearState
};