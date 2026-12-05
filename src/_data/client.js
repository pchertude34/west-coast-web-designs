module.exports = {
    "name": "West Coast Web Designs",
    "email": "info@westcoastwebdesigns.com",
    "phoneForTel": "503-962-0576",
    "phoneFormatted": "(503) 962-0576",
    "address": {
        "lineOne": "4889 Tate Ave N",
        "city": "Keizer",
        "state": "OR",
        "zip": "97303",
    },
    "socials": {
        "facebook": "https://www.facebook.com/",
        "instagram": "https://www.instagram.com/",
    },
    //! Make sure you include the file protocol (e.g. https://) and that NO TRAILING SLASH is included
    // SITE_DOMAIN lets a niche subdomain build (e.g. https://rv.westcoastwebdesigns.com) use its own canonical URLs and sitemap.
    "domain": (process.env.SITE_DOMAIN || "https://www.westcoastwebdesigns.com").replace(/\/+$/, "")
};
