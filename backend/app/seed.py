"""Populate MongoDB with the HIMAL concept content.

Run with: python -m app.seed
Safe to re-run — it replaces the content collections but leaves waitlist
submissions untouched.
"""

import asyncio

from app.db import db

COLORWAYS = [
    {
        "id": "rhododendron-crimson",
        "order": 1,
        "name": "Rhododendron Crimson",
        "hex": "#C81E33",
        "story": "The national flower, and the flag's red. Standard on every unit.",
    },
    {
        "id": "rara-indigo",
        "order": 2,
        "name": "Rara Indigo",
        "hex": "#2C4A80",
        "story": "Named for the lake in Mugu district — the deepest blue we could get through the anodising line.",
    },
    {
        "id": "basalt-slate",
        "order": 3,
        "name": "Basalt Slate",
        "hex": "#4B4A47",
        "story": "Grey mid-hill stone. The quiet option for the office.",
    },
    {
        "id": "bhaktapur-terracotta",
        "order": 4,
        "name": "Bhaktapur Terracotta",
        "hex": "#A8542F",
        "story": "Fired-clay roof tiles of the old Newar cities, reproduced in anodised aluminium.",
    },
    {
        "id": "marigold",
        "order": 5,
        "name": "Marigold",
        "hex": "#C9932E",
        "story": "A Tihar-season colourway. Sold only in the two weeks around the festival, every year.",
    },
]

SPECS = [
    {"id": "display", "order": 1, "key": "Display", "value": "6.5\" LTPO OLED, 1–120 Hz, 1,600 nits peak", "note": "readable against glacier glare"},
    {"id": "chassis", "order": 2, "key": "Chassis", "value": "Cold-forged recycled aluminium frame, moulded Dhaka-weave polymer back, Khukuri-Curve camera housing", "note": None},
    {"id": "camera", "order": 3, "key": "Camera", "value": "50 MP main w/ OIS + ultrawide · Alpenglow low-light mode tuned for dusk and prayer-flag colour · astro mode for clear high-altitude skies", "note": None},
    {"id": "battery", "order": 4, "key": "Battery", "value": "5,400 mAh silicon-anode cell, 45 W wired, rear solar-assist strip, user-swappable", "note": "up to 5%/hr direct sun"},
    {"id": "durability", "order": 5, "key": "Durability", "value": "IP68, MIL-STD-810H, rated to −20°C, fog-resistant coating for monsoon humidity swings", "note": None},
    {"id": "connectivity", "order": 6, "key": "Connectivity", "value": "Dual SIM + eSIM, satellite SOS, Wi-Fi 6E, FM radio chip, phone-to-phone mesh relay", "note": None},
    {"id": "security", "order": 7, "key": "Security", "value": "Side-mounted fingerprint, face unlock, encrypted local backup", "note": "glove-friendly"},
    {"id": "software", "order": 8, "key": "Software", "value": "Lokta OS · 6 years of updates · three scripts out of the box", "note": None},
]

PILLARS = [
    {
        "id": "reach",
        "order": 1,
        "name": "Reach",
        "element": "Blue · Sky",
        "color": "#2C5AA0",
        "features": [
            "Satellite SOS handshake the moment towers disappear, no separate device required",
            "Dual-SIM + eSIM by default",
            "Phone-to-phone mesh relay — messages hop village to village when the tower is down",
        ],
    },
    {
        "id": "terrain",
        "order": 2,
        "name": "Terrain",
        "element": "White · Wind",
        "color": "#E7E2D3",
        "features": [
            "Offline contour maps for the major routes — Annapurna, EBC, Langtang, Upper Mustang",
            "Lock-screen altimeter & barometer, cached trailhead weather",
            "Monsoon humidity guard, warns before the damp gets to the ports",
        ],
    },
    {
        "id": "power",
        "order": 3,
        "name": "Power",
        "element": "Red · Fire",
        "color": "#C81E33",
        "features": [
            "Charging that learns your local load-shedding schedule and tops up before the cut",
            "Rear solar-assist strip for trail top-ups",
            "Battery tuning built for teahouse-plug voltage swings",
        ],
    },
    {
        "id": "flow",
        "order": 4,
        "name": "Flow",
        "element": "Green · Water",
        "color": "#2E7D4F",
        "features": [
            "eSewa and Khalti built into the lock screen and camera — scan, pay, done",
            "Offline transaction queue for dead zones, settles once you're back in range",
            "Tap-to-pay for city bus and micro routes",
        ],
    },
    {
        "id": "home",
        "order": 5,
        "name": "Home",
        "element": "Yellow · Earth",
        "color": "#D8A73D",
        "features": [
            "Devanagari, Newari (Ranjana), and Maithili keyboards, out of the box",
            "Bikram Sambat calendar with a festival & tithi engine",
            "Community FM radio chip — still the fastest signal in a blackout",
        ],
    },
]


async def seed() -> None:
    await db.colorways.delete_many({})
    await db.specs.delete_many({})
    await db.pillars.delete_many({})

    await db.colorways.insert_many(COLORWAYS)
    await db.specs.insert_many(SPECS)
    await db.pillars.insert_many(PILLARS)

    await db.colorways.create_index("id", unique=True)
    await db.waitlist.create_index("colorway_id")

    print(f"Seeded {len(COLORWAYS)} colourways, {len(SPECS)} specs, {len(PILLARS)} pillars.")


if __name__ == "__main__":
    asyncio.run(seed())
