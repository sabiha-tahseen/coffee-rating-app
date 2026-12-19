const list = document.getElementById("coffee-list");
const message = document.getElementById("message");
const coffeeIcons = ["☕", "🧊", "🥛", "🍫", "🤎", "🌰"];

async function loadItems() {
  try {
    const response = await fetch("/items");
    if (!response.ok) throw new Error("Could not load coffees");
    renderItems(await response.json());
  } catch (error) {
    list.innerHTML = '<p class="loading">Unable to load coffees. Please refresh.</p>';
  }
}

function renderItems(items) {
  list.innerHTML = "";
  items.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = `coffee-row ${index === 0 && item.votes > 0 ? "leader" : ""}`;

    const rank = document.createElement("span");
    rank.className = "rank";
    rank.textContent = `#${index + 1}`;

    const icon = document.createElement("span");
    icon.className = "coffee-icon";
    icon.textContent = coffeeIcons[index % coffeeIcons.length];

    const info = document.createElement("div");
    info.className = "coffee-info";
    const name = document.createElement("div");
    name.className = "coffee-name";
    name.textContent = item.name;
    const votes = document.createElement("div");
    votes.className = "coffee-votes";
    votes.textContent = `${item.votes} ${item.votes === 1 ? "vote" : "votes"}`;
    info.append(name, votes);

    const button = document.createElement("button");
    button.className = "vote-btn";
    button.textContent = "＋ Vote";
    button.addEventListener("click", () => castVote(item.id, button));

    row.append(rank, icon, info, button);
    list.append(row);
  });
}

async function castVote(id, button) {
  button.disabled = true;
  message.textContent = "";
  try {
    const response = await fetch(`/items/${id}/vote`, { method: "POST" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Vote failed");
    message.textContent = `Vote added for ${data.name}!`;
    // Reload the server's sorted list so the displayed count is always authoritative.
    await loadItems();
  } catch (error) {
    message.textContent = error.message;
    button.disabled = false;
  }
}

loadItems();
