---
name: verify
description: Check a change to the site or the game in a real browser before committing it. Use after editing any HTML, CSS or JS here.
---
1. Run `bash scripts/check.sh`. It covers script syntax, structured data, internal links, English texts in the game, and starting and resuming a game.
2. Serve the repo with `python3 -m http.server 8000 --bind 127.0.0.1` and open the page you changed in headless Chrome at 390×844, because most visitors and the game's player are on phones.
3. Block requests to other hosts, above all `keruy-chat.fomichov-developer.workers.dev`. A message sent there reaches the live chat and gets answered as if the player wrote it.
4. Use the part you changed, and try one thing that should be refused, such as building without enough money. For the game, also load a save made before the change: put it in `localStorage.kd_save1` and press СТАРТ.
5. Look at a screenshot. On site pages, check both the dark and the light theme. In the game, check Ukrainian and English when the text changed.

Report what you tried and attach the screenshot.
