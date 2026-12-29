<p align="center"><a href="https://pastel-anish.vercel.app"><img src="app/logo.svg" width="96" alt="The Pastel logo, a letter P with a small face"></a></p>
<h1 align="center">Pastel</h1>
<p align="center"><b>A box of colors for your website.</b></p>
<p align="center">Start with a finished design, change any part, keep the files. Free, no account.</p>
<h3 align="center"><a href="https://pastel-anish.vercel.app">Open Pastel: pastel-anish.vercel.app</a></h3>

[![The front page of Pastel, with the heading: What should your website look like?](app/share.jpg)](https://pastel-anish.vercel.app)

## What you can do

- **Start with one of 30 designs**, or from an empty page.
- **Click anything to change it.** Type on the page, drag things around, swap the pictures.
- **Try 1001 effects** for backgrounds, headlines, pictures, scrolling, buttons and more. They play on your own page as you choose.
- **Pick from 61 color sets**, mix your own, or take the colors from a photo.
- **Add more pages**, your own photos and videos, sounds, and looks for festivals such as Diwali, Holi, Eid and Christmas.
- **Send a remix link**, so somebody else can start from your design.
- **Keep it.** Download the whole website as plain files, or put it online in your own Vercel account.

![The builder: a list of choices on the left, the website on the right](listing/1-build.png)

![Some of the designs you can start from](listing/3-designs.png)

## Good to know

- Your work is saved in your own browser. Your pictures and videos stay on your computer until you publish.
- It works on phones, and people who turn off motion get a calm page.
- It can't do online payments, visitor accounts, or forms that collect messages yet.

## Run it on your computer

You need [Node](https://nodejs.org). There is nothing to install and nothing to build.

```
git clone https://github.com/Anish-Juyal-01/pastel.git
cd pastel
node tools/serve.mjs
```

Then open http://localhost:5200. Everything works there except putting a site online, which only the live site can do.

## How it is made

Plain HTML, CSS and JavaScript, with no libraries. The objects are 3D pictures stored as light instead of color, so they can wear any color set.

| Folder | What is in it |
|---|---|
| `app` | Pastel itself: the front page and the builder |
| `engine` | The effects, designs and colors, and the code that writes the finished website |
| `pics` | The pictures |
| `api` | The one small piece that runs on a server, for publishing to Vercel |
| `tools` | The local server, and what drew the pictures |
| `tests` | The tests |

To run the quick tests:

```
node tests/check.mjs
```
