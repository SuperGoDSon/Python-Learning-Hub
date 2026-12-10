# Python Learning Hub

Learn Python in your browser with runnable code, short challenges, and a five-step roadmap. No installation or account needed for the live site.

**[Open Python Learning Hub](https://supergodson.github.io/Python-Learning-Hub/)**

| Where to start | What you can do |
| --- | --- |
| [Playground](https://supergodson.github.io/Python-Learning-Hub/?page=playground) | Run real Python and try four coding challenges with hints and tests. |
| [Roadmap](https://supergodson.github.io/Python-Learning-Hub/?page=roadmap) | Follow five milestones and check off your progress. |
| [Examples](https://supergodson.github.io/Python-Learning-Hub/?page=examples) | Explore seven annotated Python examples. |
| [Quiz](https://supergodson.github.io/Python-Learning-Hub/?page=quiz) | Answer eight questions with feedback. |
| [Rune Dash](https://supergodson.github.io/Python-Learning-Hub/?page=game) | Collect runes, dodge sentinels, and copy the matching Python game. |
| [Resources](https://supergodson.github.io/Python-Learning-Hub/?page=resources) | Find free learning resources and answers to common questions. |

On the live site, drafts and progress are saved in your browser.

## Run locally

From the project folder:

```sh
python -m http.server 8090
```

Open [localhost:8090](http://localhost:8090). To use the optional SQLite-backed leaderboard and progress sync, run `cargo run` instead and open [localhost:3000](http://localhost:3000). The Rust build requires Cargo and a C compiler.
