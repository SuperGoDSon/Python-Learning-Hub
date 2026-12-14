# Python Learning Hub

Learn Python in your browser with runnable code, short challenges, and a five-step roadmap. No installation or account needed for the live site.

**[Open Python Learning Hub](https://supergodson.github.io/Python-Learning-Hub/)** · [Try the five-minute lesson](https://supergodson.github.io/Python-Learning-Hub/?page=playground&lesson=first)

| Where to start | What you can do |
| --- | --- |
| [Playground](https://supergodson.github.io/Python-Learning-Hub/?page=playground) | Run real Python and try four coding challenges with hints and tests. |
| [Roadmap](https://supergodson.github.io/Python-Learning-Hub/?page=roadmap) | Follow five milestones and check off your progress. |
| [Examples](https://supergodson.github.io/Python-Learning-Hub/?page=examples) | Explore seven annotated Python examples. |
| [Quiz](https://supergodson.github.io/Python-Learning-Hub/?page=quiz) | Answer eight questions with feedback. |
| [Rune Dash](https://supergodson.github.io/Python-Learning-Hub/?page=game) | Collect runes, dodge sentinels, and copy the matching Python game. |
| [Resources](https://supergodson.github.io/Python-Learning-Hub/?page=resources) | Find free learning resources and answers to common questions. |

Drafts and progress stay in this browser. The first lesson has its own draft and does not overwrite free practice. There is no account, leaderboard submission, or cross-device sync.

## Technology

The static site uses **HTML, CSS, and JavaScript**. The playground downloads the pinned Pyodide runtime on first run and executes code in a background worker. This needs a network connection and is not a security sandbox. The homepage artwork is an original AI-assisted render; the site does not load fonts from an external service.

## Run locally

From the project folder:

```sh
python -m http.server 8090
```

Open [localhost:8090](http://localhost:8090). No backend or database is required.

**Contribution credit:** Ace (OpenAI) helped with the design, glass-serpent artwork, first lesson, Rune Dash fixes, and documentation.


## Source map

- `index.html`: the labeled page sections, route map, learning content and existing interactive tools.
- `assets/studio.css`: the hero, navigation, new lesson, responsive layouts and motion preferences.
- `assets/studio-*.webp`: optimized studio artwork and its small navigation mark.

When checking a change, open Home, Playground, Roadmap, Examples, Quiz, Game and Resources through the header on a phone and desktop. Run a Python example, switch between First lesson and Free practice to verify both drafts are saved separately, and check that keyboard navigation and reduced-motion preferences still work.
