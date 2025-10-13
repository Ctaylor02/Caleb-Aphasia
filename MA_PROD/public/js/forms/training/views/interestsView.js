import state from '../../../utils/state.js';
import * as dom from '../../../utils/dom.js';

/**
 * Renders the interest management UI and connects logic for adding,
 * deleting, and saving interest-based data.
 */
export function createInterestsView() {
  const interestsSection = document.getElementById('training-interests-section');
  if (!interestsSection) {
    console.error('Missing #training-interests-section element.');
    return;
  }

  // Render HTML for the interests view
  interestsSection.innerHTML = `
    <h2>Enter Your Interests</h2>
    <div class="form-group">
      <input type="text" id="interest-input" placeholder="e.g., gardening, painting, music" />
      <button id="add-interest-btn" class="menu-button">Add</button>
    </div>
    <ul id="interests-list"></ul>
    <div class="button-group">
      <button id="submit-interests-btn" class="menu-button-negative">
        <i class="fas fa-check icon-left"></i> Submit & Return
      </button>
      <button id="clear-interests-btn" class="menu-button">
        <i class="fas fa-trash icon-left"></i> Clear All
      </button>
    </div>
  `;

  dom.show(interestsSection);

  const input = document.getElementById('interest-input');
  const addBtn = document.getElementById('add-interest-btn');
  const list = document.getElementById('interests-list');
  const clearBtn = document.getElementById('clear-interests-btn');
  const submitBtn = document.getElementById('submit-interests-btn');

  // Load and display any previously saved interests
  refreshInterestList();

  // === Event Handlers ===

  // Add interest
  addBtn.onclick = () => {
    const val = input.value.trim();
    if (val) {
      const interests = state.interests || [];
      if (!interests.includes(val)) {
        interests.push(val);
        state.interests = interests;
        refreshInterestList();
      }
      input.value = '';
    }
  };

  // Clear all interests
  clearBtn.onclick = () => {
    if (confirm('Clear all saved interests?')) {
      state.interests = [];
      refreshInterestList();
    }
  };

  // Submit & Return
  submitBtn.onclick = () => {
    console.log('Interests saved:', state.interests);
    dom.hide(interestsSection);
    dom.show(document.getElementById('training-start-section'));
  };

  // === Helper Function ===
  function refreshInterestList() {
    list.innerHTML = '';
    const interests = state.interests || [];

    if (interests.length === 0) {
      list.innerHTML = '<p><em>No interests added yet.</em></p>';
      return;
    }

    interests.forEach((interest, index) => {
      const li = document.createElement('li');
      li.textContent = interest;

      const removeBtn = document.createElement('button');
      removeBtn.className = 'icon-button';
      removeBtn.innerHTML = '<i class="fas fa-times"></i>';
      removeBtn.onclick = () => {
        const updated = interests.filter((_, i) => i !== index);
        state.interests = updated;
        refreshInterestList();
      };

      li.appendChild(removeBtn);
      list.appendChild(li);
    });
  }
}
