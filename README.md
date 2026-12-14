# A.K. Sriharsha – Portfolio

Personal portfolio: Unity, XR and digital twin engineering.
Live site: https://sriharsha-portfolio-001.web.app

## Structure

```
public/
  index.html   page layout, styles and the 3D hero (Three.js)
  content.js   ALL text content: projects, lab, skills, jobs, resume link
  harsha.jpg   profile photo
firebase.json  Firebase Hosting settings
```

## Updating the site

Most updates only touch `public/content.js`:

- **New recorded project:** copy a line in `work`, change the title, description,
  tags and YouTube video id (the part after `youtu.be/`).
- **Lab project shipped:** change its `st` status text and add `demo:'https://...'`
  and/or `code:'https://github.com/...'`.
- **New job or skill:** edit `jobs` or `skills`.
- **Resume:** nothing to change. Replace the PDF in Google Drive with
  *Manage versions → Upload new version*; the link stays the same.

Then publish:

```
git add .
git commit -m "Update projects"
git push
```

If GitHub auto-deploy is set up (`firebase init hosting:github`), the push publishes the
site. Otherwise run `firebase deploy --only hosting`.

## Preview locally

```
npx serve public
```
