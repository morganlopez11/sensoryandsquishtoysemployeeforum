
const posts = [
    {
        date: "2026-12-08",
        title: "Welcome to the Employee Forum!",
        info: "This board is where all store updates, sales, and announcements will be posted.\n\nCheck back at the start of every shift. The newest posts are always at the top."
    },
    {
        date: "2026-12-13",
        ends: "2026-12-19",
        title: "Spend $50 Holiday Promo Starts Today",
        info: "Starting 12/13/2026, customers who spend $50 or more get a free t shirt. This deal ends on 12/19/2026. Click instructions for more information!",
        instructions: "1. Ring up the customer's items as normal.\n2. Check that the total is $50 or more before tax.\n3. Ask what size they wear, and grab a logo tee in their size.\n4. Ring the barcode on the side of the pos, and manually discount the shirt 100%.\n5. Offer to bag the shirt for them, and continue the transaction as normal."
    },
    {
        date: "2026-12-21",
        ends: "2027-01-01",
        title: "Free gift + 10% off everything in store",
        info: "Starting 12/20/2026, customers who spend $50 or more get a free gift and 10% off everything in store. This deal ends on 01/01/2027. Click instructions for more information!",
        instructions: "1. Ring up the customer's items as normal.\n2. Check that the total is $50 or more before tax.\n3. Select one of the free gift bags located besides the register and ring it up using the barcode on the back.\n4.Manually discount the entire order 10%.\n5. Proceed with checkout as usual."
    },
    {
        date: "2026-12-27",
        title: "Christmas Items up to 50% off",
        info: "Starting 12/26/2026, all of our holiday themed items are up to 50% off. They have already been changed in the system, so all you need to do is scan as normal!",
    },
    {
        date: "2026-12-31",
        title: "Buy 1 Get 1 15% off Silver, Gold, and Blue Items.",
        info: "For New Years we are doing a special sale! Buy One get One 15% off silver, gold, and blue items in store. This does not apply to the educational section, such as learning resources products. This deal is active from New years day, until January 5th.",
        instructions: "As you are scanning products, keep in mind how many silver, gold, and blue items there are. If there are 2, take 15% off the second item (not the entire order, just the one item.) If there are 4, do the same thing twice. This deal can be used a maximum of 3 times.",
    },
];

function formatDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function hasEnded(post) {
    if (!post.ends) return false;
    const [year, month, day] = post.ends.split("-").map(Number);
    return new Date() >= new Date(year, month - 1, day + 1);
}

function makePost(post) {
    const card = document.createElement("article");
    card.className = "post";

    const date = document.createElement("div");
    date.className = "post-date";
    date.textContent = formatDate(post.date);

    const title = document.createElement("h2");
    title.className = "post-title";
    title.textContent = post.title;

    const body = document.createElement("div");
    body.className = "post-body";

    const info = document.createElement("div");
    info.className = "post-info";
    info.textContent = post.info;
    body.appendChild(info);

    card.append(date, title, body);

    if (post.instructions && post.instructions.trim() !== "") {
        const overlay = document.createElement("div");
        overlay.className = "post-instructions";

        const heading = document.createElement("div");
        heading.className = "instructions-heading";
        heading.innerHTML = "<span>Instructions</span>";

        const closeBtn = document.createElement("button");
        closeBtn.className = "close-btn";
        closeBtn.setAttribute("aria-label", "Close instructions");
        closeBtn.textContent = "×";
        heading.appendChild(closeBtn);

        const text = document.createElement("div");
        text.className = "post-instructions-text";
        text.textContent = post.instructions;

        overlay.append(heading, text);
        body.appendChild(overlay);

        const button = document.createElement("button");
        button.className = "instructions-btn";
        button.textContent = "Instructions";
        button.setAttribute("aria-expanded", "false");
        card.appendChild(button);

        button.addEventListener("click", () => {
            const isOpen = overlay.classList.toggle("open");
            body.classList.toggle("showing-instructions", isOpen);
            button.textContent = isOpen ? "Hide Instructions" : "Instructions";
            button.setAttribute("aria-expanded", String(isOpen));
        });

        closeBtn.addEventListener("click", () => {
            overlay.classList.remove("open");
            body.classList.remove("showing-instructions");
            button.textContent = "Instructions";
            button.setAttribute("aria-expanded", "false");
        });
    }

    return card;
}

function showPosts() {
    const feed = document.getElementById("feed");
    const sorted = posts
        .map((post, index) => ({ post, index }))
        .sort((a, b) => b.post.date.localeCompare(a.post.date) || b.index - a.index)
        .map(item => item.post);

    sorted.forEach(post => {
        const card = makePost(post);
        if (hasEnded(post)) {
            card.classList.add("post-older");
        }
        feed.appendChild(card);
    });
}

showPosts();
