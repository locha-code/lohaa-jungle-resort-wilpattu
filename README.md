* Lohaa Jungle Resort — Official Website

A fast, responsive, and SEO-optimized hospitality website built for **Lohaa Jungle Resort** (a property of **Lohaa Group Hotels**), located in **Pandulagama, Anuradhapura, Sri Lanka**.

**Live Website:** [https://wilpattu.lohaagroup.com/](https://wilpattu.lohaagroup.com/)

---

## 📌 Project Overview

Designed to provide travelers, pilgrims, and wildlife enthusiasts visiting **Wilpattu National Park** and the **Anuradhapura Sacred City (Atamasthana)** with a direct, zero-commission booking experience.

###  Key Features
- **Interactive Room Gallery:** JavaScript-powered image toggles allowing guests to inspect room exteriors, interiors, verandas, and garden surroundings.
- **Direct WhatsApp Booking Engine:** Dynamically formats guest details, selected room type, check-in/check-out dates, and guest count into a pre-filled WhatsApp inquiry message.
- **Entity-Based SEO & JSON-LD Schema:** Structured data (`schema.org/Resort`) defining organizational hierarchy, geographic location, amenities, and local points of interest for search engines and generative AI systems.
- **Local Travel Guide & FAQ:** Curated visitor guide covering Ruwanwelisaya, Jaya Sri Maha Bodhi, Tissa Wewa, Mihintale, and Wilpattu safari access.
- **Responsive & Lightweight:** Built with pure HTML5, CSS3, and Vanilla JavaScript without heavy external frameworks for rapid mobile load times.

---

##  Tech Stack & Deployment
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6)
- **SEO & Indexing:** JSON-LD Structured Data, XML Sitemap (`sitemap.xml`), `robots.txt`, Google Search Console
- **Hosting & CI/CD:** GitHub + Netlify Continuous Deployment
- **DNS & SSL:** Custom subdomain configured via Porkbun DNS with automated HTTPS

---

##  Repository Structure

```text
lohaa-jungle-resort-wilpattu/
├── index.html      # Main landing page, Schema markup, rooms, travel guide, FAQ & booking form
├── style.css       # Custom responsive styling, layout grids, and UI components
├── script.js       # Room photo switcher and WhatsApp booking message generator
├── sitemap.xml     # Search engine indexing map
├── robots.txt      # Crawler directives
└── images/         # Optimized resort, room, and garden photography
