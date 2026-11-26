# Beyond the Pixels preview

From the repository root, run `npm run dev -- --host=127.0.0.1`. In Windows PowerShell, use `npm.cmd run dev '--' '--host=127.0.0.1'` to preserve the flags.

- Animated preview at `http://127.0.0.1:4327/portfolio-v2/`
- Still preview at `http://127.0.0.1:4327/portfolio-v2/?still=1`
- Current portfolio at `http://127.0.0.1:4327/`

Open About to see the halftone and scroll down to reveal the original image. Scroll back to reverse the transition. The featured project artwork is illustrative.

The separate review build uses `npm run build -- --config portfolio-v2/vite.config.js` and writes to `dist/portfolio-v2-build`. In Windows PowerShell, use `npm.cmd run build '--' '--config' 'portfolio-v2/vite.config.js'`. Use the dev server command above to follow links from the preview into the current portfolio.
