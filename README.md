# Problem Set

A website that draws a random technical problem at a difficulty you choose from 1 to 10:

- **Mathematics**: competition problems from AMC 8 to the Putnam and IMO, brainteasers, Project Euler–style computation, Lean 4 proofs, and review problems from linear algebra, probability and statistics courses.
- **Computer science**: coding exercises, competitive programming (LeetCode, Codeforces, USACO, AtCoder, CSES, ICPC, IOI), and review problems from algorithms, theory of computation, NLP and deep learning courses.
- **Projects**: build things from scratch (autograd, GPT, gradient-boosted trees, RL post-training pipelines), data science, model families (genetic algorithms, Poisson GLMs, HMMs, Gaussian processes), small discoveries, engineering, and formal methods.
- **Random**: any of the three.

Problems come with progressive hints, a solution or reference approach, and, when the answer is a number or a short string, an answer checker. Generators produce endless drills at the lower levels. History and solved problems are kept in the browser (localStorage); there is no server.

## Running it

```
npm install
npm run dev        # local dev server at http://localhost:5173
npm run validate   # check every problem file and generator
npm test           # unit tests
npm run build      # static site in dist/
```

## Adding problems

Problems live in Markdown files under `content/`, many problems per file. [CONTENT_GUIDE.md](CONTENT_GUIDE.md) describes the format, the difficulty scale, the categories and the quality bar. Run `npm run validate -- path/to/file.md` after editing; it checks metadata, renders all math with KaTeX, and finds duplicate ids.

Procedural generators live in `src/generators/` and implement the `ProblemGenerator` interface in `src/generators/types.ts`.

## Layout

| path | what it is |
|---|---|
| `content/` | the problem bank, by type and source |
| `src/lib/` | parsing, Markdown + KaTeX rendering, answer checking, drawing problems, saved progress |
| `src/generators/` | procedural problem generators |
| `src/ui/` | the type plates, the difficulty dial, the problem sheet, the notebook |
| `src/visuals/` | the topographic background (simplex noise + marching squares) and line-drawn glyphs |
| `src/styles/` | CSS |
| `scripts/validate.ts` | the content validator |

## Deploying

`.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages. Enable it under Settings → Pages → Source: GitHub Actions, then run the workflow from the Actions tab.
