# Cal State Fullerton Public Administration and Political Science Honor Societies Website

This repository contains the official website for two honor societies at Cal State Fullerton. As the faculty advisor for these societies, I've developed this site to provide essential information and resources for current and prospective members.

## Features

- **Membership Information**: Details about how to become a member and the benefits of joining.
- **Qualifications**: Criteria for joining the honor societies.
- **Resources**: Useful resources for members and those interested in the fields of Public Administration and Political Science.
- **Scholarship**: Information about scholarship opportunities available to members.
- **Application Form**: Integrated with Formspree and reCaptcha for secure and efficient form submissions.

## Technologies Used

- **Jekyll**: GitHub Pages builds the site from the templates in `_layouts/` and `_includes/` and the data files in `_data/`. A workflow in `.github/workflows/pages.yml` builds and deploys on every push to `main`.
- **HTML & CSS**: Plain CSS in `assets/css/site.css`, using the [CSUF web colors](https://brand.fullerton.edu/colors/), with dark mode and reduced-motion support. No Bootstrap or icon fonts.
- **Formspree**: The application form on `/apply/` posts to Formspree, which emails each application for review.

## Updating each semester

Everything that changes from term to term lives in `_data/`. Edit these files on GitHub and commit to `main`; the site rebuilds in a minute or two.

- **`_data/cycle.yml`**: the term name, the application deadline (`YYYY-MM-DD`) and the banquet date, time and place. Leave a value as `""` and the site shows "to be announced". The form stays open after the deadline; the status line just changes to say the deadline has passed.
- **`_data/officers.yml`**: chapter officers. Put photos in `images/officers/`. An empty list shows "Officers will be listed here soon."
- **`_data/events.yml`**: other chapter events. Past events drop off on the next build.
- **`_data/faq.yml`**: the FAQ on the home page.

The dues, the faculty advisor (Rob Robinson; add an email there to show it on the site), the site contact and the Formspree endpoint are in `_config.yml`.

## Notes

- Users who fork or clone the repository should use their own Formspree endpoint (`formspree_endpoint` in `_config.yml`).
- The site is hosted on GitHub Pages at psa.csuf.club. Users who fork or clone the repository should host the site on their own server.
- The site is laid out for phones first and tested at desktop widths. Users who fork or clone the repository should test the site on other devices and browsers.

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/dadams-AU/honors-psa.git
   cd honors-psa
   ```
2. Install Jekyll 3.10 (the version GitHub Pages uses) and preview the site:
   ```bash
   gem install jekyll -v 3.10.0 kramdown-parser-gfm webrick
   jekyll serve
   ```
   Then open http://localhost:4000.
3. To run the accessibility checks, build the site, then:
   ```bash
   npm install
   node test-accessibility.js
   ```

## Contribution

While this website is tailored for the honor societies at Cal State Fullerton, it can serve as a template or inspiration for other faculty members or institutions looking to set up a similar platform. Contributions to improve or expand the site are welcome!

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your changes.
4. Submit a pull request.

## License
 
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
