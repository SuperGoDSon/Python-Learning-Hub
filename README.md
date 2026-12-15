# Python Learning Hub

**[Try the five-minute lesson](https://python-learning-hub.pages.dev/?page=playground&lesson=first)**

I built this so you can try Python without installing anything. Run a line, change it, and see what happens.

![The first lesson in Python Learning Hub: the editor shows print("Hello, Python!") and the output pane shows Hello, Python!](docs/first-python-run.png)

## Run it → Change it → Try a challenge

1. **Run it.** Open the lesson and press **Run code**. The first run needs internet to load Python.
2. **Change it.** Swap `Hello, Python!` for your own message and run it again. When you’re ready, switch to **Free practice** to start a separate draft.
3. **Try a challenge.** Open [Sum the even numbers](https://python-learning-hub.pages.dev/?page=playground#challenges). Use the hint if you get stuck, then press **Check solution**.

## What to try next

| Go to | What you’ll do |
| --- | --- |
| [Playground](https://python-learning-hub.pages.dev/?page=playground) | Run your own code or try four challenges with hints and tests. |
| [Roadmap](https://python-learning-hub.pages.dev/?page=roadmap) | Work through five milestones and check off what you finish. |
| [Examples](https://python-learning-hub.pages.dev/?page=examples) | Read seven short examples and see how they work. |
| [Quiz](https://python-learning-hub.pages.dev/?page=quiz) | Answer eight questions and read the explanation for each one. |
| [Rune Dash](https://python-learning-hub.pages.dev/?page=game) | Pick up runes, dodge sentinels, and try the matching Python code. |
| [Resources](https://python-learning-hub.pages.dev/?page=resources) | Find free material for your next step. |

## Where your work is saved

Drafts, solved challenges, and roadmap progress stay in the browser you use on Cloudflare. There’s no account or cross-device sync. Copy any code you want to keep before clearing site data.

The playground uses Pyodide to run Python in a browser worker. It isn't a security sandbox. Run code you understand, and keep passwords, API keys, and private data out of the editor. [Read the privacy page](https://python-learning-hub.pages.dev/?page=privacy).

## Verified on Cloudflare

Checked on December 15, 2026: the first lesson, free practice, all four coding challenges, and stopping and rerunning code. The eight-question quiz completed and restarted, roadmap progress survived a reload, and Rune Dash’s keyboard and touch controls and reset worked. The playground layout passed at four widths, from 320 to 1366 pixels.

## Run it locally

From the repo folder, run:

```sh
python -m http.server 8090 --bind 127.0.0.1
```

Open [localhost:8090](http://localhost:8090/). No backend or database is needed. The playground still needs internet access for the first Python download.

- `index.html` contains the learning pages, playground, quiz, and game.
- `assets/studio.css` holds the layout, styling, and motion rules.

**Credits:** Ace (OpenAI) helped with the design, first lesson, Rune Dash fixes, and docs.
