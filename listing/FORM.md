# Answers for Vercel's Create Integration form

Open https://vercel.com/dashboard/integrations/console and press **Create**. Copy these in. It is a connectable account integration, not a native one, so skip anything about products, billing, Base URL and Redirect Login URL.

| Field | Answer |
|---|---|
| Name | Pastel |
| URL Slug | `pastel-builder` (if it is taken, choose another and remember it) |
| Developer | Your name. Vercel says generally a legal name |
| Contact Email | Yours. Only Vercel sees it |
| Support Contact Email | **Everybody can see this one.** Use an address you don't mind showing |
| Short Description | Design a website by choosing, then publish it to your own Vercel account. |
| Logo | `listing/logo.png` |
| Category | The closest one to building websites |
| Website | https://pastel-anish.vercel.app |
| Documentation URL | https://pastel-anish.vercel.app/help.html |
| Support URL | https://pastel-anish.vercel.app/help.html |
| EULA URL | https://pastel-anish.vercel.app/terms.html |
| Privacy Policy URL | https://pastel-anish.vercel.app/privacy.html |
| Feature Media | `listing/1-build.png`, `listing/2-publish.png`, `listing/3-designs.png` |
| Redirect URL | https://pastel-anish.vercel.app/connected.html |
| API Scopes | **Deployments**: Read/Write. **Projects**: Read/Write. Everything else: None |
| Webhook URL, Configuration URL, Additional Information | Leave empty |

**Overview:**

```
**Pastel** is a free website builder for people who don't write code. Start with a finished design, change the colors, fonts, words and effects right on the page, and press one button to put it online.

With this integration, Pastel publishes straight to your own Vercel account:

- Your site gets its own project and address.
- Publishing again after a change updates the same site.
- Files go from your browser to Vercel. Pastel doesn't store them.

The site is plain HTML, CSS and JavaScript, so you can also download it and keep it.
```

At the end Vercel asks you to accept its Integrations Marketplace Agreement. Read it, that one is yours to decide.

## After submitting

It gets a "Community" badge. It is not listed in Vercel's marketplace, but it works from Pastel right away. No review is needed for that.

The integration's page shows a **Client ID** and a **Client Secret**. In the **pastel-anish** project on Vercel, open Settings, then Environment Variables, and add these for Production:

| Name | Value |
|---|---|
| `PUBLISH_SLUG` | the URL Slug from above |
| `PUBLISH_ID` | the Client ID |
| `PUBLISH_SECRET` | the Client Secret, marked as Sensitive. Never in a chat or a file |

Then the site has to be deployed once more, and the button appears under Finish.
