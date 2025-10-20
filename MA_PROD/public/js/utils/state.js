/* =============================================================================
  File: state.js
  Path: js/utils/state.js
  Description: Holds global state object for caching training data and conversation context.
  Author: Samuel Petrarca
  Updated: 2025-10-12 by Caleb Taylor — Added interests array support
============================================================================= */

// Prefix applied to all keys stored in sessionStorage
const storageKeyPrefix = 'myAphasia_';

/**
 * Centralized app state proxy, backed by sessionStorage.
 * Reads and writes structured prompt/training data using simple JS properties.
 */
const state = {
	// === Prompting Data ===

	get cachedTrainingData() {
		return sessionStorage.getItem(storageKeyPrefix + 'cachedTrainingData') || '';
	},
	set cachedTrainingData(value) {
		sessionStorage.setItem(storageKeyPrefix + 'cachedTrainingData', value);
	},

	get cachedConversation() {
		return sessionStorage.getItem(storageKeyPrefix + 'cachedConversation') || '';
	},
	set cachedConversation(value) {
		sessionStorage.setItem(storageKeyPrefix + 'cachedConversation', value);
	},

	get cachedCategories() {
		const value = sessionStorage.getItem(storageKeyPrefix + 'cachedCategories');
		return value ? JSON.parse(value) : [];
	},
	set cachedCategories(value) {
		sessionStorage.setItem(storageKeyPrefix + 'cachedCategories', JSON.stringify(value));
	},

	get cachedExclude() {
		return sessionStorage.getItem(storageKeyPrefix + 'cachedExclude') || '';
	},
	set cachedExclude(value) {
		sessionStorage.setItem(storageKeyPrefix + 'cachedExclude', value);
	},

	get cachedSubcatExclude() {
		return sessionStorage.getItem(storageKeyPrefix + 'cachedSubcatExclude') || '';
	},
	set cachedSubcatExclude(value) {
		sessionStorage.setItem(storageKeyPrefix + 'cachedSubcatExclude', value);
	},

	get cachedOriginalCategory() {
		return sessionStorage.getItem(storageKeyPrefix + 'cachedOriginalCategory') || '';
	},
	set cachedOriginalCategory(value) {
		sessionStorage.setItem(storageKeyPrefix + 'cachedOriginalCategory', value);
	},

	get cachedSubcategories() {
		const value = sessionStorage.getItem(storageKeyPrefix + 'cachedSubcategories');
		return value ? JSON.parse(value) : [];
	},
	set cachedSubcategories(value) {
		sessionStorage.setItem(storageKeyPrefix + 'cachedSubcategories', JSON.stringify(value));
	},

	// === Training Data ===

	get name() {
		return sessionStorage.getItem(storageKeyPrefix + 'name') || '';
	},
	set name(value) {
		sessionStorage.setItem(storageKeyPrefix + 'name', value);
	},

	get gender() {
		return sessionStorage.getItem(storageKeyPrefix + 'gender') || '';
	},
	set gender(value) {
		sessionStorage.setItem(storageKeyPrefix + 'gender', value);
	},

	get ageGroup() {
		return sessionStorage.getItem(storageKeyPrefix + 'ageGroup') || '';
	},
	set ageGroup(value) {
		sessionStorage.setItem(storageKeyPrefix + 'ageGroup', value);
	},

	/**
	 * Family data (spouse, kids, pets, otherFamily) is grouped under a single object
	 * for storage efficiency and easier bulk serialization.
	 */
	get family() {
		const value = sessionStorage.getItem(storageKeyPrefix + 'family');
		return value ? JSON.parse(value) : {};
	},
	set family(value) {
		sessionStorage.setItem(storageKeyPrefix + 'family', JSON.stringify(value));
	},

	get spouse() {
		return this.family.spouse || { type: "None", title: "", name: "" };
	},
	set spouse(value) {
		let fam = this.family;
		fam.spouse = value;
		this.family = fam;
	},

	get kids() {
		return this.family.kids || [];
	},
	set kids(value) {
		let fam = this.family;
		fam.kids = value;
		this.family = fam;
	},

	get pets() {
		return this.family.pets || [];
	},
	set pets(value) {
		let fam = this.family;
		fam.pets = value;
		this.family = fam;
	},

	get otherFamily() {
		return this.family.otherFamily || [];
	},
	set otherFamily(value) {
		let fam = this.family;
		fam.otherFamily = value;
		this.family = fam;
	},

	get hobby() {
		return sessionStorage.getItem(storageKeyPrefix + 'hobby') || '';
	},
	set hobby(value) {
		sessionStorage.setItem(storageKeyPrefix + 'hobby', value);
	},

	get profession() {
		return sessionStorage.getItem(storageKeyPrefix + 'profession') || '';
	},
	set profession(value) {
		sessionStorage.setItem(storageKeyPrefix + 'profession', value);
	},

	// === New Feature: User Interests ===
	// Stores an array of user-defined interests (e.g., ["gardening", "music"])
	get interests() {
		const value = sessionStorage.getItem(storageKeyPrefix + 'interests');
		return value ? JSON.parse(value) : [];
	},
	set interests(value) {
		sessionStorage.setItem(storageKeyPrefix + 'interests', JSON.stringify(value));
	}
};

export default state;
