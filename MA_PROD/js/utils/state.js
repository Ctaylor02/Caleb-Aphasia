/**
 * File: js/utils/state.js
 * Description: Global state management using sessionStorage with automatic JSON handling
 *              and namespacing via a prefix. Provides getters and setters for all application state fields.
 * Author: Samuel Petrarca
 * Date: 03/31/2025
 */

// Prefix applied to all keys stored in sessionStorage
const storageKeyPrefix = 'myAphasia_';

/**
 * This `state` object provides a centralized interface for reading from
 * and writing to sessionStorage using clean property accessors.
 * It automatically parses/stores JSON where needed and falls back to safe defaults.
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

	// Optional catch-all object for full family data structure
	get family() {
		const value = sessionStorage.getItem(storageKeyPrefix + 'family');
		return value ? JSON.parse(value) : {};
	},
	set family(value) {
		sessionStorage.setItem(storageKeyPrefix + 'family', JSON.stringify(value));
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
	}
};

export default state;
