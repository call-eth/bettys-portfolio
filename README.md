# BETTY.G — Creative Portfolio

A responsive portfolio website for Betelhem Gezahegn, showcasing graphic design, video editing, branding, print design, UI/UX work, and digital creativity.

## Features

- Responsive single-page portfolio with hash-based navigation
- Home, work, about, and contact sections
- Filterable project gallery
- Dedicated project detail pages
- Social media, print, branding, UI/UX, and video categories
- Contact form that prepares messages through WhatsApp or Telegram
- Accessible navigation, skip link, keyboard focus states, and reduced-motion support

## Project Structure

```text
portfolio/
  extracted.html  # Page structure and project templates
  extracted.css   # Responsive styles and animations
  extracted.js    # Routing, project data, filtering, and interactions
  bety.jpg        # Portrait image
  smposter/       # Social media design assets
  printdesigns/   # Print design assets
  otherdesigns/   # Additional design work
  PDF/            # PDF deliverables
  videos/         # Video portfolio assets
```

## Running the Website

The site is static and can be opened directly in a browser. For the most reliable local testing, serve the `portfolio` directory with a local web server:

```powershell
cd portfolio
python -m http.server 8000
```

Then visit `http://localhost:8000/extracted.html`.

## Customizing Projects

Project cards and project detail content are managed in `portfolio/extracted.js` in the `P` array near the top of the file.

Each project can include:

- Title and category
- Description
- Cover or gallery images
- Video paths
- Client, year, role, and tools
- Objectives, challenge, approach, and outcome

Update `extracted.html` and `extracted.css` for page structure and visual changes.

## Contact

- Email: [bettycutest@gmail.com](mailto:bettycutest@gmail.com)
- Phone: [+251 983 55 34 22](tel:+251983553422)
- WhatsApp: [251 983 55 34 22](https://wa.me/251983553422?s=t)
- Telegram: [@bety_geze](https://t.me/bety_geze)
- LinkedIn: [Betelhem Gezahegn](https://www.linkedin.com/in/betelhem-gezahegn/)

## License

Portfolio content and image assets belong to their respective owner. Add a license here if the source code is intended for public reuse.
