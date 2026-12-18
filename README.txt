CONCEPT HEALTH CLINIC WEBSITE
Updated 17 December 2026

PACKAGE
Website HTML, CSS, JavaScript, images, hosting configuration and this README.
No build or package installation is required. Upload the contents of this ZIP
into your hosting site's public/web root, keeping the folder structure intact.
index.html is the homepage. Use a local HTTP server for a full local preview.

HOSTING
Use HTTPS. Apache hosts can use the included .htaccess; Netlify/Cloudflare-style
hosts can use _redirects and _headers. vercel.json is included for Vercel.
Confirm clean page URLs, redirects and headers with your chosen hosting provider.
Update sitemap.xml, robots.txt and canonical URLs if the production domain changes.

CONTACT AND FORMS
Phone: (903) 600-2100
Fax: (903) 205-8034
Email: info@concepthealthclinic.com
The inquiry backend is NOT configured. js/config.js has forms.endpoint set to
an empty string. The website currently provides phone/email fallback; it does
not automatically deliver submitted inquiries to the clinic. Configure and test
a suitable form endpoint before advertising online inquiry delivery.
The forms are for general inquiries only, not private medical information.

UPDATES IN THIS VERSION
Three accessible text-size choices: standard, large and extra-large. Preferences
persist across pages in the visitor's browser. High contrast remains available.
The supplied clinic building image appears in the Home hero without cropping.
Home visits added to the hero, service cards and existing website FAQ sections.
Fax details added alongside clinic phone references and contact structured data.

MAINTENANCE
Edit page content in the matching HTML files. Shared interactive configuration
is in js/config.js. CSS source and minified assets are both included in css/.
If editing CSS, regenerate its matching minified file and update cache query
strings in HTML so browsers load the new styles. Preserve accessibility labels,
keyboard interaction, responsive layout and reduced-motion behavior.
Business details also appear in HTML and JSON-LD; update these consistently.

LATEST REFINEMENTS
Phone/fax spacing corrected. Reading controls redesigned. Home key returns to
the top outside text fields and widgets with their own keyboard navigation.
Hero and About images use responsive WebP variants. Card tilt updates are
scheduled once per animation frame.
