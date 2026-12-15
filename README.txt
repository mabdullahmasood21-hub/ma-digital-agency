M.A. DIGITAL AGENCY WEBSITE
============================

PROJECT FILES
Seven HTML pages: index.html, about.html, services.html, portfolio.html,
pricing.html, contact.html and faq.html.
Shared files: style.css, script.js and favicon.svg.
assets/images and assets/icons are included for your future images/icons.

RUN LOCALLY IN CHROME
1. Extract MA-Digital-Agency-Website.zip.
2. Open the MA-Digital-Agency folder.
3. Double-click index.html and choose Google Chrome if asked.
This is a static HTML/CSS/JavaScript website; no installation or server is needed.

EMAILJS (OPTIONAL AUTOMATIC EMAIL)
The contact form uses a mailto fallback until EmailJS is configured.
1. Create an account at https://www.emailjs.com/ and connect an email service.
2. Create a template with variables: {{from_name}}, {{reply_to}}, {{phone}},
   {{package}}, {{message}}. Set the recipient in the EmailJS dashboard to
   mabdullahmasood21@gmail.com.
3. Copy your Service ID, Template ID and Public Key.
4. The supplied Service ID, Template ID and Public Key have already been added to script.js.
5. Make sure your EmailJS template uses these variables: {{from_name}}, {{reply_to}}, {{phone}}, {{package}}, {{message}}, and {{to_email}}. Set the recipient to your agency email in the EmailJS dashboard.
6. Test the form. The Public Key is intended for browser use.
Never place a private key or email password in frontend code. Check EmailJS
current free-plan quotas and configure allowed origins where available.

FREE PUBLISHING — GITHUB PAGES
1. Create a GitHub account and a new public repository.
2. Upload all files and folders from this project.
3. Open repository Settings > Pages.
4. Choose Deploy from a branch, select main and /(root), then Save.
5. Wait for GitHub Pages to publish and open the URL displayed there.

FREE PUBLISHING — NETLIFY
1. Create a free Netlify account.
2. Select Add new site / Deploy manually.
3. Drag the extracted project folder into the deploy area.
4. Use the generated website URL after deployment.

IMPORTANT
The package inclusions are proposed scope details. Confirm exact pages, content,
hosting, domain, revisions, delivery time and extra features with each customer
before starting. Hosting and domain charges are separate unless agreed otherwise.
Portfolio designs are sample concepts, not completed client work.
Google Fonts require an internet connection; system font fallbacks are included.


EMAILJS TEMPLATE VARIABLES
Use these exact variables in your EmailJS email template:
{{from_name}}
{{reply_to}}
{{phone}}
{{service_required}}
{{package}}
{{submission_time}}
{{message}}
{{to_email}}

The Service Required field is selected by the customer on the contact form.
Submission Time is automatically generated using Pakistan time (Asia/Karachi).
