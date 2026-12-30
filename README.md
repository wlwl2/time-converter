# time-converter

An offline web time converter. Built using Gatsby.js, Luxon.js and IANA work.

Use **Hour format** to switch all clocks and date inputs between 24-hour time
(the default) and 12-hour time with AM/PM. The choice is saved in this browser;
it does not change any time zone or the instant being converted. After installing
dependencies, run `node test/hour-formats.js` to check both display formats.

Meant to be a very static site. Only using front-end/client-side/browser 
features.

Based on 1970 time zones.

See:

https://data.iana.org/time-zones/theory.html or https://www.iana.org/time-zones/theory

https://www.iana.org/time-zones/releases

and the data folder in the source files of this repo for zone1970.tab.

See "Updating Published App" for details on how to update the app if you are 
customizing your own copy of this repository.

## Getting Started

Use this repo at your own risk, it uses old versions of software and may be 
insecure depending on how you use it.

Requirements (Windows 11 installation):

1) Visual Studio Community (2026)- at least "Desktop development with C++" selected  

2) [Node.js](https://nodejs.org/en/) (v12.22.12) You can use a node version 
manager/switcher.

3) Gatsby CLI (v2.11.0) `npm install -g gatsby-cli@2.11.0`

4) Add to Path (env variable): C:\Users\user-name\AppData\Local\Author Software\nvm\installs\v12.22.12 if needed.

5) You can check for success with `gatsby --version` in the root of this project.

6) Also run `npm i`.

## Contributing to or customizing this application

DSTs and locations might change over time, so one way to make a significant
contribution would be to keep these things updated.

### Locations and Adding Custom Time Zones

Currently, each location and linked time-zone follows this format:

```js
{ 
  location: 'Boston', 
  timeZone: 'America/New_York' 
}
```

The current time zones are from tzdb-2019c -> zone1970.tab.
(https://www.iana.org/time-zones)

IANA time zones are extracted to:

`tz-and-comments-only-raw.js` using `extract-tz-comments.js`

They take the format:

```js
{
  "TZ": "Antarctica/Rothera",
  "comments": "Rothera"
}
```

Where `TZ` contains the IANA time zone, and `comments` for the official 
IANA time zones are not really important and are not currently used.

Custom time zones are COMBINED/CONCATENATED to the IANA time zones
(`tz-and-comments-only-raw.js`) in:

`combined-custom-times.js` using `add-custom-timezones.js`

Custom time zones take the format:

```js
{
  "TZ": "US PT Pacific Time (C)",
  "comments": "America/Los_Angeles"
}
```

Where the `(C)` at the end of `TZ` indicates a custom time zone, and the 
IANA time zone is now moved into the comments (the comments ONLY consists of 
the IANA time zone). You can add any name in front of the `(C)`. Both 
`TZ` and `comments` are used for custom time zones.

During development in React.js components, custom time zones are handled by 
using this condition:

`indexOf("(C)") !== -1`

Just do a search for this condition in all of the `*.js` files using your 
favorite code editor.

Look at:

1) src\components\TimeRightNow\TIMEZONES_WITH_COMMENTS.js

where you add the contents of the final combined file.

2) INITIAL_CARD_ZONES.js

to show them on the time right now.

### DST

If Luxon/browser APIs/existing sources are already handling this, I'll see if I
can update this in the future to handle DST changes down to the hour.

### Other things to be done

- Accessibility
- Testing/Support for low-price devices
- Format customization (as in DD MM YYYY etc.)

## Publishing to GitHub

If you encounter any problems, you can try to
remove the `node_modules` directory and `package-lock.json` file.

Then run `npm i` again to reinstall node modules.

See https://github.com/babel/babel/issues/11216#issuecomment-595400322

### Updating Published App

I guess you should build beforehand: `gatsby build`.

Run `npm run deploy`.

Note: See "First-Time Set Up" if the app has not been published to GitHub yet. 

**Do not make any changes to the gh-pages branch.** 

There is no .gitignore file there. Things might crash. The only time you ever
need to touch the gh-pages branch is when you first create it (with nothing
inside it) on the remote/local. Even that might already be automated.

When you run `npm run deploy` all contents of the public folder will be moved to
your repository’s gh-pages branch.

### First-Time Set-Up

1. Update `./gatsby-config.js`.
```js
// In gatsby-config.js:
module.exports = {
  pathPrefix: "/reponame",
}
```

2. Update `./package.json`
```js
// package.json
"scripts": {
  "deploy": "gatsby build --prefix-paths && gh-pages -d public"
}
```

3. Run `npm run deploy`.

Your app should automatically appear at:

https://yourusername.github.io/reponame/

All contents of the **public** folder will be moved to your repository’s
gh-pages branch. A commit is automatically created and pushed to the 
remote gh-pages branch.

## Development

Run `gatsby develop`.

## Building and Production

Run `gatsby build` to build the project and output to the root `./public`
folder.

Run `gatsby serve` after building to serve the build.

