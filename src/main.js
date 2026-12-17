/** @type {HTMLUListElement} */
const connections = document.querySelector("ul");

/** My connection links */
const links = [
	{
		name: "GitHub",
		url: "https://github.com/hyperz111",
	},
	{
		name: "X",
		url: "https://x.com/hyper_z11",
	},
	{
		name: "TikTok",
		url: "https://tiktok.com/@hyperz111",
	},
	{
		name: "YouTube",
		url: "https://www.youtube.com/channel/UCG_UcaZe9jG9HY2hg3b7K3g",
	},
	{
		name: "Spotify",
		url: "https://open.spotify.com/user/31oib2epa67o7ccro3j2z6pf55cq",
	},
	{
		name: "Instagram",
		url: "https://instagram.com/hyperz111",
	},
	{
		name: "Threads",
		url: "https://threads.com/hyperz111",
	},
	{
		name: "Facebook",
		url: "https://www.facebook.com/share/1CQbRZ4zxS/",
	},
];

for (const link of links) {
	const anchor = document.createElement("a");
	anchor.href = link.url;
	anchor.innerText = link.name;

	const item = document.createElement("li");
	item.append(anchor);
	connections.append(item);
}

/** @type {HTMLTextAreaElement} */
const cssInput = document.querySelector("textarea");
/** @type {HTMLButtonElement} */
const applyButton = document.querySelector("button");

const cssTag = document.createElement("style");
document.head.append(cssTag);
let css = "";

cssInput.addEventListener("input", () => {
	css = cssInput.value;
});

applyButton.addEventListener("click", () => {
	cssTag.innerText = css;
});
