// 1. Select the container
let userContainer = document.getElementById("user-container");

// 2. Define the async function to get the data
async function fetchUsers() {
    let url = "https://jsonplaceholder.typicode.com/users";
    
    try {
        let response = await fetch(url);
        let users = await response.json(); // This is our array of 10 users

        // For now, just log it to prove it works
        console.log("Got the users!");
        console.log(users);
        

        
       function displayUsers(users){
    let htmlcard = users.map((users)=>{
        return`
        <div class = "user-card">
                <h3>${users.name}</h3>
                <p>Email: ${users.email}</p>
                <p>Phone: ${users.phone}</p>


        </div>`

    });
    let allhtmlcard = htmlcard.join("");
    userContainer.innerHTML = allhtmlcard ;

        

        }
        // This is the next step, but we will write it
         displayUsers(users); 

    } catch (error) {
        console.log("Error fetching users:", error);
        userContainer.innerText = "Failed to load users. Please try again.";
    }
}

// 3. Call the function to start the app!
fetchUsers();