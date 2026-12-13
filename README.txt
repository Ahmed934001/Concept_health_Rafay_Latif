CONCEPT HEALTH CLINIC - WEBSITE FILES
Updated: 14 December 2026

CONTENTS
All 10 website pages, images, editable/minified CSS, JavaScript and hosting
configuration files. Includes the latest Home page 3D glass effects and
card hover effects. No QA report or testing scripts are included.

HOSTING / UPLOAD
1. Extract this ZIP.
2. Upload its website files and folders directly to your hosting document
   root (often public_html). index.html must be in that root, not inside
   an additional folder.
3. Keep css/, js/ and assets/ folders and their filenames unchanged.
4. No npm installation or build command is needed for this static website.
5. Enable HTTPS and connect the clinic's domain through your hosting provider.
6. Configure clean URLs: /about should serve about.html, /contact should serve
   contact.html, and likewise for the other pages. The included _redirects
   and _headers files work on compatible hosts; vercel.json is provided for
   Vercel. Other hosts need equivalent routing/header configuration.
7. Confirm the canonical domain www.concepthealthclinic.com matches the final
   domain. Update canonical/social URLs, robots.txt and sitemap.xml if it differs.
8. Open each page after deployment and check navigation, images, appointment
   links, telephone/SMS/email links and the Google Maps directions link.

INQUIRY FORM - IMPORTANT
Automatic email delivery to info@concepthealthclinic.com is NOT connected.
The website currently provides phone/email fallback instructions.
A working server-side form handler must be configured via forms.endpoint in
js/config.js before online inquiries can be delivered automatically.
Test actual email receipt after the backend is connected. Never put secret
API keys or email-service passwords in public HTML or JavaScript files.

EDITING
HTML files contain page content. js/config.js holds shared business settings.
css/home-3d.css and css/home-reveal.css contain Home-only visual effects.
Pages currently load the corresponding .min.css files: if you edit a CSS
source file, regenerate/update its .min.css counterpart too. Refresh asset
cache-version query strings in the HTML and clear hosting caches after edits.
Keep a backup of this ZIP before making changes.

APPOINTMENTS
Appointment buttons open the clinic's external patient portal. Portal account,
booking availability and portal settings are managed by the clinic separately.
