# Python Learning Hub

I built this so you can try Python without installing anything. Start with a line of code, change it, and see what happens.

**[Start the five-minute lesson](https://python-learning-hub.pages.dev/?page=playground&lesson=first)** · [Open the live Hub on Cloudflare](https://python-learning-hub.pages.dev/)

The current site source is on [`cloudflare-live`](https://github.com/SuperGoDSon/Python-Learning-Hub/tree/cloudflare-live). The [older GitHub Pages site](https://supergodson.github.io/Python-Learning-Hub/) is still available if you need to return to a saved draft.

## Start here

1. Open the first lesson and press **Run code**. Change the message inside `print()` and run it again. Python downloads the first time you run it, so you'll need an internet connection.
2. Switch to **Free practice** to try your own code. It has a separate draft, so your first lesson stays where you left it.
3. Try **Sum the even numbers** when you’re ready. Use the hint if you get stuck, then press **Check solution** to see which tests passed.

## What to try next

| Go to | What you’ll do |
| --- | --- |
| [Playground](https://python-learning-hub.pages.dev/?page=playground) | Run your own code or try four challenges with hints and tests. |
| [Roadmap](https://python-learning-hub.pages.dev/?page=roadmap) | Work through five milestones and check off what you finish. |
| [Examples](https://python-learning-hub.pages.dev/?page=examples) | Read seven short examples and see how they work. |
| [Quiz](https://python-learning-hub.pages.dev/?page=quiz) | Answer eight questions and read the explanation for each one. |
| [Rune Dash](https://python-learning-hub.pages.dev/?page=game) | Pick up runes, dodge sentinels, and try the matching Python code. |
| [Resources](https://python-learning-hub.pages.dev/?page=resources) | Find free material for your next step. |

## Where your work goes

Drafts, solved challenges, and roadmap progress stay in this browser. There’s no account or sync between site addresses. Drafts and progress from the older GitHub Pages site do not move to Cloudflare. Copy the code you want to keep before clearing site data.

The playground uses Pyodide to run Python in a browser worker. It isn't a security sandbox. Run code you understand, and keep passwords, API keys, and private data out of the editor. [Read the privacy page](https://python-learning-hub.pages.dev/?page=privacy).

## Run it locally

Check out the `cloudflare-live` branch for the current design. From the repo folder, run:

```sh
python -m http.server 8090 --bind 127.0.0.1
```

Open [localhost:8090](http://localhost:8090/). No backend or database is needed. The playground still needs internet access for the first Python download.

- `index.html` contains the learning pages, playground, quiz, and game.
- `assets/studio.css` holds the layout, styling, and motion rules.

**Credits:** Ace (OpenAI) helped with the design, first lesson, Rune Dash fixes, and docs. The serpent artwork on the older site was AI-assisted.
