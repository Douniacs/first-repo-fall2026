// Supabase connection. Use the PUBLISHABLE key here, never the secret one.
const SUPABASE_URL = "https://hyehjguocigmcownuhrj.supabase.co";
const SUPABASE_KEY = "sb_publishable_LVcmVdDtEBaxhORCLSsmFQ_KZueNU1U";

// A profile holds everything one card needs to show.
class Profile {
    constructor({ id, name, level, points, photo, bio, color, linkedin }) {
        this.id = id;
        this.name = name;
        this.level = level;
        this.points = points;
        this.photo = photo;
        this.bio = bio;
        this.color = color;
        this.linkedin = linkedin;
    }
}

// Filled from the Supabase "students" table by loadProfiles().
let client;
let profiles = [];

// Add a comma to big numbers: 13154 becomes 13,154.
function formatPoints(points) {
    return points.toLocaleString("en-US");
}

// Build the HTML for one card. data-index tells the buttons which profile to change.
function buildCard(profile, index) {
    return $(`
        <div class="card" data-index="${index}">
            <div class="profile" style="background-color: ${profile.color}">
                <span class="badge">Level ${profile.level}</span>
                <img src="${profile.photo}" alt="${profile.name}">
                <span class="badge points">${formatPoints(profile.points)} points</span>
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

// One click handler for all + and - buttons (event delegation).
// The new total is saved in Supabase first, then shown on the card.
$("#card-container").on("click", ".plus, .minus", async function () {
    const $card = $(this).closest(".card");
    const $buttons = $card.find("button");
    const profile = profiles[$card.data("index")];
    const newPoints = profile.points + ($(this).hasClass("plus") ? 1 : -1);

    $buttons.prop("disabled", true); // wait for the save before the next click
    const { error } = await client
        .from("students")
        .update({ points: newPoints })
        .eq("id", profile.id)
        .select("points")
        .single(); // gives an error if no row was changed
    $buttons.prop("disabled", false);

    if (error) {
        console.error(error);
        alert("Points were not saved: " + error.message);
        return;
    }

    profile.points = newPoints;
    $card.find(".points").text(`${formatPoints(newPoints)} points`);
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

// Read every student from Supabase, then draw the cards.
async function loadProfiles() {
    const $container = $("#card-container");

    if (SUPABASE_URL.startsWith("YOUR_")) {
        $container.text("Add your Supabase URL and key at the top of script.js.");
        return;
    }

    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    const { data, error } = await client.from("students").select("*").order("id");

    if (error) {
        console.error(error);
        $container.text("Could not load the cards: " + error.message);
        return;
    }
    if (data.length === 0) {
        $container.text("No students found. Did you run setup.sql?");
        return;
    }

    profiles = data.map((row) => new Profile(row));
    showCards();
}

loadProfiles();
