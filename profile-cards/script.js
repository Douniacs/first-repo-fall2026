// A profile holds everything one card needs to show.
class Profile {
    constructor({ name, level, points, photo, bio, color, linkedin }) {
        this.name = name;
        this.level = level;
        this.points = points;
        this.photo = photo;
        this.bio = bio;
        this.color = color;
        this.linkedin = linkedin;
    }
}

const BIO = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.";
const PHOTO = "https://www.w3schools.com/howto/img_avatar.png";
const LINKEDIN = "https://www.linkedin.com/";

const profiles = [
    new Profile({ name: "John Doe", level: 13, points: 5434, photo: PHOTO, bio: BIO, color: "#3015e8", linkedin: LINKEDIN }),
    new Profile({ name: "Johnny Doe", level: 14, points: 5532, photo: PHOTO, bio: BIO, color: "#c83e2b", linkedin: LINKEDIN }),
    new Profile({ name: "Jack Pap", level: 26, points: 3434, photo: PHOTO, bio: BIO, color: "#e6c200", linkedin: LINKEDIN }),
    new Profile({ name: "Peach Reap", level: 26, points: 3434, photo: PHOTO, bio: BIO, color: "#808080", linkedin: LINKEDIN }),
];

// Build the HTML for one card. data-index tells the buttons which profile to change.
function buildCard(profile, index) {
    return $(`
        <div class="card" data-index="${index}">
            <div class="profile" style="background-color: ${profile.color}">
                <span class="badge">Level ${profile.level}</span>
                <img src="${profile.photo}" alt="${profile.name}">
                <span class="badge points">${profile.points} points</span>
                <div class="point-buttons">
                    <button class="minus">-</button>
                    <button class="plus">+</button>
                </div>
            </div>
            <div class="info">
                <h2>${profile.name}</h2>
                <p>${profile.bio}</p>
                <a class="linkedin" href="${profile.linkedin}" target="_blank">
                    <i class="fa fa-linkedin-square"></i>
                </a>
            </div>
        </div>
    `);
}

// Draw every card from scratch (emptying first avoids duplicates).
function showCards() {
    const $container = $("#card-container").empty();
    profiles.forEach((profile, index) => $container.append(buildCard(profile, index)));
}

// One click handler for all + and - buttons (event delegation),
// so no onclick attributes are needed in the HTML.
$("#card-container").on("click", ".plus, .minus", function () {
    const $card = $(this).closest(".card");
    const profile = profiles[$card.data("index")];
    profile.points += $(this).hasClass("plus") ? 1 : -1;
    $card.find(".points").text(`${profile.points} points`);
});

// Each sort option says how to compare two profiles.
const sorters = {
    name: (a, b) => a.name.localeCompare(b.name),
    level: (a, b) => b.level - a.level,
    points: (a, b) => b.points - a.points,
};

$("#sortBy").on("change", function () {
    profiles.sort(sorters[this.value]);
    showCards();
});

showCards();
