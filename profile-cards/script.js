class User {
    constructor(name, level, points, imageURL, description, color, linkedInURL) {
        this.name = name;
        this.level = level;
        this.points = points;
        this.imageURL = imageURL;
        this.description = description;
        this.color = color;
        this.linkedInURL = linkedInURL;
    }
}

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.";
const AVATAR = "https://www.w3schools.com/howto/img_avatar.png";

const allUsers = [
    new User("John Doe", 13, 5434, AVATAR, LOREM, "#3015e8", "https://www.linkedin.com/"),
    new User("Johnny Doe", 14, 5532, AVATAR, LOREM, "#c83e2b", "https://www.linkedin.com/"),
    new User("Jack Pap", 26, 3434, AVATAR, LOREM, "#e6c200", "https://www.linkedin.com/"),
    new User("Peach Reap", 26, 3434, AVATAR, LOREM, "#808080", "https://www.linkedin.com/"),
];

// build one card and append it to the page
function addUserCardToDOM(user) {
    $("#card-container").append(`
        <div class="card">
            <div class="profile" style="background-color: ${user.color}">
                <span class="badge">Level ${user.level}</span>
                <img src="${user.imageURL}" alt="${user.name}">
                <span class="badge user-point" data-name="${user.name}">${user.points} points</span>
                <div class="point-buttons">
                    <button onclick="decrementPoints('${user.name}')">-</button>
                    <button onclick="incrementPoints('${user.name}')">+</button>
                </div>
            </div>
            <div class="info">
                <h2>${user.name}</h2>
                <p>${user.description}</p>
                <a class="linkedin" href="${user.linkedInURL}" target="_blank" aria-label="${user.name} on LinkedIn">
                    <i class="fa fa-linkedin-square"></i>
                </a>
            </div>
        </div>
    `);
}

// clear the container first so re-rendering never duplicates cards
function renderUsersToDOM(userList) {
    $("#card-container").empty();
    userList.forEach(addUserCardToDOM);
}

function changePoints(name, amount) {
    const user = allUsers.find((u) => u.name === name);
    user.points += amount;
    $(`.user-point[data-name="${name}"]`).text(`${user.points} points`);
}

function incrementPoints(name) {
    changePoints(name, 1);
}

function decrementPoints(name) {
    changePoints(name, -1);
}

// numbers sort high to low, names sort A to Z
function sortUsers() {
    const property = $("#sortBy").val();
    allUsers.sort((a, b) => {
        if (property === "name") return a.name.localeCompare(b.name);
        return b[property] - a[property];
    });
    renderUsersToDOM(allUsers);
}

renderUsersToDOM(allUsers);
