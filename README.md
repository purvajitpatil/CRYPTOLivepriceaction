# Crypto Live Price Action

**A landing page that shows live Bitcoin, Ethereum and Dogecoin prices in US dollars.** Written in plain HTML, CSS and JavaScript, without a framework or a build step.

`HTML` `CSS` `JavaScript` `CoinGecko API`

## Screenshots

![Landing page with live prices](screenshots/home.png)

Prices as shown on 29 December 2026.

## Features

- Prices from the free CoinGecko API, refreshed every 30 seconds.
- A dash instead of a wrong price when the API cannot be reached.

## Run it

```bash
git clone https://github.com/purvajitpatil/CRYPTOLivepriceaction.git
cd CRYPTOLivepriceaction
```

Open `index.html` in a browser. No key or installation is needed.

## Files

```
index.html    page
style.css     layout and styling
script.js     loads and refreshes the prices
images/       coin pictures and background
```

## Limits

A learning project: the menu links and buttons are placeholders, and nothing can be bought or sold. The free CoinGecko API limits how often it can be called.
