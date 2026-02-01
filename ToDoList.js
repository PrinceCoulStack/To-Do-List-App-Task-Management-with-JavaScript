const currentDate = document.getElementById("date");
const timeInput = document.getElementById('timeInput');
const activityInput = document.getElementById('activityInput');
const addButton = document.getElementById("addActivity");
const userName = document.getElementById("userName");
const name = document.getElementById("name");

// Check if user already exists in localStorage
let savedUser = localStorage.getItem("user");

if (savedUser) {
    // If found, show it directly
    userName.innerText = savedUser.toUpperCase();
} else {
    // If not found, ask the user
    let FullName = prompt("Enter Your Full Name: ");
    if (FullName) {
        localStorage.setItem("user", FullName);
        userName.innerText = FullName;
    }else {
        userName.innerText = "Guest"; // Default if no name provided
    }
}

// activity List 
const activities = document.querySelector(".activities");


//Current date
currentDate.innerHTML = new Date().toLocaleDateString("en-GH");

// Load saved activities from localStorage
//JSON.parse(...) → converts the saved string back into an array of objects.
//LocalSorage.getItem(); will return the value of the array or don't display anything if there is no value
let savedActivities = JSON.parse(localStorage.getItem("activities")) || [];
displayActivities();

// //Add new activity
addButton.addEventListener("click",()=>{
    let currentActivity = activityInput.value.trim();
    let activityTime = timeInput.value.trim();

    if(currentActivity){

        //Create an object which will get the list of details
        const newActivity = {
            time: activityTime || "--:--",
            text: currentActivity
        };

        //add new activity into the activity list
        savedActivities.push(newActivity);
        //saves the updated array back into storage.
        localStorage.setItem("activities", JSON.stringify(savedActivities));
        displayActivities();

        //Clear inputs
        activityInput.value = "";
        timeInput.value = "";

    }
});

//Display activities
function displayActivities(){
    //Modifies the ul that displays list so that it won't duplicate
    activities.innerHTML = "";
    //Loops through the savedActivities array
    savedActivities.forEach((act, index) => {
         const li = document.createElement("li");
         
       li.innerHTML = `
      <span class="activity-time">${act.time}</span> - 
      <span class="activity-text">${act.text}</span>
      <button class="delete" data-index = "${index}"><i class="fa-solid fa-trash"></i></button>
      <button class="edit" data-index = "${index}"><i class="fa-solid fa-pen"></i></button>
    `;
         activities.appendChild(li);
    });
}

// even delegation for delete
activities.addEventListener("click", (e) =>{
    //checks if the clicked element was a delete button.
    if(e.target.closest(".delete")){
        //dataset.index → gets the activity index (from when we built <li>).
       let index =  e.target.closest(".delete").dataset.index; // Remove the task
       //removes that item from the array 
       savedActivities.splice(index, 1);
    //    Updates localStorage and re-displays the list.
        localStorage.setItem("activities", JSON.stringify(savedActivities));
        displayActivities();
    }
});


// // Even delegation for edit
activities.addEventListener("click", (e) =>{
    if (e.target.closest(".edit")) {
        const index = e.target.closest(".edit").dataset.index;
        //Get current object ({time, text}) from the array.
        let current = savedActivities[index];
        //Show a prompt box pre-filled with the old values.
        const newTime = prompt("Edit time (HH:MM): ", current.time);
        const newText = prompt("Edit activity: ", current.text);
        //If user types new values → update the object.
        if (newTime !== null && newTime.trim() !=="") {
            current.time = newTime;
        }
        if(newText !== null && newText.trim() !== ""){
            current.text = newText;
        }

        //Save back to localStorage and refresh the list.
        localStorage.setItem("activities", JSON.stringify(savedActivities));
        displayActivities();
    }
});


//Background Color
const light = document.querySelector(".light");
const dark = document.querySelector(".dark");
const timeLabel = document.getElementById("timeLabel");

dark.addEventListener("click", ()=>{
    // document.body.style.backgroundColor = "black";
    document.body.classList.add("bckDark");
    timeLabel.style.color = "#fff";
    name.style.color = "#fff";
    document.body.classList.remove("bckLight");
    localStorage.setItem("theme", "dark");
});
light.addEventListener("click", ()=>{
    document.body.classList.add('bckLight');
    timeLabel.style.color = "#000";
    name.style.color = "#000";
    document.body.classList.remove('bckDark');
    localStorage.setItem("theme", "light" );
});

//When the page loads, check if user saved a theme before. If yes, apply it automatically.
const savedTheme = localStorage.getItem("theme");
if(savedTheme === 'dark'){
    document.body.classList.add("bckDark");
    timeLabel.style.color = "#fff";
    name.style.color = "#fff";
}else{
    document.body.classList.add("bckLight");
    timeLabel.style.color = "#000";
    name.style.color = "#000";
}




