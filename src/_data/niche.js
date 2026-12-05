// Picks which niche's copy the site is built with.
// Set NICHE in the environment (e.g. per Netlify site) to build a different niche.
// See README.md -> "Niches & subdomains".

const niches = {
    rv: require("./niches/rv"),
};

const key = process.env.NICHE || "rv";

if (!niches[key]) {
    throw new Error(`Unknown NICHE "${key}". Available: ${Object.keys(niches).join(", ")}`);
}

module.exports = niches[key];
