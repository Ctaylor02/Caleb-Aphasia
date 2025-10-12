import { app } from "./firebaseInit.js";
import { auth } from "./firebaseInit.js";
import { db } from "./firebaseInit.js";
import state from "../utils/state.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";


export async function syncFamily() {
    try{
        await setDoc(doc(db, "Family", auth.currentUser.uid));
        console.log("Sync Successful")
    } catch (error) {
        console.error("There was an error setting Family data in Firestore")
    }
}

export async function importFamily() {
    try{
        var familyData = await getDoc(doc(db, "Family", auth.currentUser.uid));
        familyData = familyData.data()

        state.family = familyData
        console.log("Import Successful")
    } catch (error) {
        console.error("There was an error while fetching User data from Firestore")
    }
}

export async function importUser() {
    try{
        var userData = await getDoc(doc(db, "Users", auth.currentUser.uid));
        userData = userData.data()

        state.name = userData.name
        state.gender = userData.gender
        state.career = userData.profession
        state.ageGroup = userData.agegroup
        console.log("Import Successful")
    } catch (error) {
        console.error(error)
    }
}

export async function syncUser() {
    try{
        await setDoc(doc(db, "Users", auth.currentUser.uid), 
        { 
            name: state.name,
            gender: state.gender,
            career: state.profession,
            agegroup: state.ageGroup
        }, { merge: true });
        console.log("Sync Successful")
    } catch (error) {
        console.error("There was an error while setting User data in Firestore")
        }
    }
