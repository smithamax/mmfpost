// Everything here runs in the browser. Nothing is sent anywhere.

const journeys = [
  {
    status: "Stuck at the Sup Stage",
    eta: "Will leave when the headliner finishes. Or Monday.",
    steps: [
      "Parcel lodged at the front gate, bag searched, vibes approved",
      "Carried through Camp, stopped for a sausage roll",
      "Arrived at the Supernatural Amphitheatre",
      "Driver sat down on a couch for one song",
      "Driver is still on the couch",
    ],
  },
  {
    status: "Delivered by esky",
    eta: "Delivered. Slightly damp.",
    steps: [
      "Parcel packed on ice next to the tinnies",
      "Esky dragged across the paddock by two blokes in hi-vis tutus",
      "Esky lost a wheel near the chai tent",
      "Esky rolled down the Sup hill under its own power",
      "Delivered to a stranger who swears they'll pass it on",
    ],
  },
  {
    status: "Awarded the Boot",
    eta: "Not delivered. Ascended.",
    steps: [
      "Parcel picked up from the campground",
      "Parcel played an absolutely blinding set",
      "13,000 punters raised a boot in its honour",
      "Parcel has been held aloft for 40 minutes",
      "Parcel is now a legend and no longer accepting mail",
    ],
  },
  {
    status: "Refused: No Dickheads Policy",
    eta: "Returned to sender. Have a think about it.",
    steps: [
      "Parcel lodged at the gate",
      "Parcel pushed in at the dunny queue",
      "Parcel was rude to a volunteer",
      "Aunty has been informed",
      "Returned to sender with a stern note",
    ],
  },
  {
    status: "Running the Meredith Gift",
    eta: "Arriving at speed, wearing nothing but its shipping label.",
    steps: [
      "Parcel registered for the Gift",
      "Parcel removed its packaging",
      "Parcel is sprinting down the Sup",
      "Crowd is cheering, parcel is not slowing down",
    ],
  },
  {
    status: "Lost in the campground",
    eta: "Somewhere near a flag with an inflatable shark on it.",
    steps: [
      "Parcel collected from the car park",
      "Courier set out to find 'the tent near the big tree'",
      "Every tent is near a big tree",
      "Courier has made new friends and joined their camp",
      "Delivery attempted at the wrong gazebo, 11 times",
    ],
  },
  {
    status: "Out for delivery (in a gumboot)",
    eta: "Left gumboot only. Right gumboot is out of scope.",
    steps: [
      "Overnight rain detected",
      "Paddock converted to mud",
      "Parcel transferred into a single gumboot for safety",
      "Gumboot stuck in mud near the Sup",
      "Gumboot recovered, parcel still inside, morale high",
    ],
  },
];

const slots = ["Fri 2:14pm", "Fri 6:40pm", "Sat 12:03am", "Sat 4:51pm", "Sun 1:20am", "Sun 11:58am"];

function hash(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function track(raw) {
  const code = raw.trim().toUpperCase() || "BOOT-2026-SUP";
  let journey = journeys[hash(code) % journeys.length];
  if (code.includes("BOOT")) journey = journeys[2];
  else if (code.includes("ESKY")) journey = journeys[1];
  else if (code.includes("SUP")) journey = journeys[0];

  const result = document.getElementById("result");
  result.replaceChildren(
    el("p", { className: "code", textContent: `Tracking number ${code}` }),
    el("h3", { textContent: "Your parcel" }),
    el("span", { className: "status", textContent: journey.status }),
    el("ol", { className: "timeline" }, journey.steps.map((step, i) =>
      el("li", {}, [el("time", { textContent: slots[i] }), step]))),
    el("p", { className: "eta", textContent: journey.eta }),
  );
  result.hidden = false;
}

const input = document.getElementById("tracking");
document.getElementById("track-btn").addEventListener("click", () => track(input.value));
input.addEventListener("keydown", (e) => { if (e.key === "Enter") track(input.value); });
document.querySelectorAll(".chip").forEach((chip) =>
  chip.addEventListener("click", () => { input.value = chip.dataset.code; track(chip.dataset.code); }));

const quotes = {
  couch: {
    regular: "A couch by Regular Post costs 4 mates and a lot of swearing. Arrives on the Sup hill by Saturday arvo.",
    esky: "A couch won't fit in an esky. We tried. The esky is now a couch.",
    boot: "A couch can earn the Boot only by hosting the best nap of the weekend. Many have tried.",
  },
  esky: {
    regular: "A full esky by Regular Post: 2 sets of carrying, and it arrives lighter than it left. Mysterious.",
    esky: "An esky inside an esky. Postage is one ice bag and one bad pun.",
    boot: "The esky that got the Boot is still talked about. It had cold ones when nobody else did.",
  },
  gumboot: {
    regular: "One left gumboot: free postage, because nobody wants it without the right one.",
    esky: "Gumboot by Esky Express arrives dry for once. Price: your dignity.",
    boot: "A boot getting the Boot. Postage is waived, and Aunty sheds a single tear.",
  },
  glitter: {
    regular: "Glitter by Regular Post costs nothing up front. You will be paying for it until 2031.",
    esky: "Glitter in an esky. Every tinny in the esky is now fabulous.",
    boot: "Glitter can't be held aloft. It's already everywhere, including your boot.",
  },
  tent: {
    regular: "A wet tent by Regular Post: 1 bin bag, 1 sigh. Will dry out by about Wednesday.",
    esky: "A tent will not fit in an esky, but the esky will fit in the tent. Booked.",
    boot: "A tent that survived Saturday night's rain deserves the Boot. Approved.",
  },
};

const item = document.getElementById("calc-item");
const tier = document.getElementById("calc-tier");
const out = document.getElementById("calc-out");
const quote = () => { out.textContent = quotes[item.value][tier.value]; };
item.addEventListener("change", quote);
tier.addEventListener("change", quote);
quote();
