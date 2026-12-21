# Contributing

You can contribute for free on macOS or Windows. All you need is a GitHub account and the tools below. Start with a small text or layout fix that doesn't need sign-in or database access.

## 1. Install your tools

| macOS | Windows |
|---|---|
| Install [VS Code](https://code.visualstudio.com/), [Node.js LTS](https://nodejs.org/), and [Git](https://git-scm.com/install/mac). If macOS prompts you to install the Command Line Tools when you run `git --version` in Terminal, accept the prompt. | Install [VS Code](https://code.visualstudio.com/), [Node.js LTS](https://nodejs.org/), and [Git for Windows](https://git-scm.com/install/windows). You don't need WSL. |

Reopen VS Code after installing the tools. To use AI, open Copilot Chat in VS Code and sign in with your GitHub account. [GitHub Copilot Free](https://docs.github.com/copilot/get-started/plans-for-github-copilot) has limited chat and agent usage but doesn't require a paid subscription.

## 2. Get the project running

1. Open [the repository](https://github.com/stevendicarlo2/foraging_tracking) and click **Fork** to make a copy under your GitHub account. You don't need write access to the original.
2. In VS Code, open the Command Palette (`Cmd+Shift+P` on macOS, `Ctrl+Shift+P` on Windows), choose **Git: Clone**, and paste your fork's URL. Open the cloned folder when prompted.
3. Open **Terminal → New Terminal**, then run `npm ci` followed by `npm run dev`. In Windows PowerShell, use `npm.cmd ci` and `npm.cmd run dev` to avoid a blocked `npm.ps1` script without changing security settings. Open [localhost:3001](http://localhost:3001).

You don't need Vercel access or a `.env.local` file to work on pages that don't use sign-in or the database. If your task needs either feature, see [local setup](development.md#setup) and use development credentials, not production secrets. Never commit `.env.local`.

## 3. Send your first change

1. Create a branch with **Git: Create Branch** in VS Code. Keep it to one small change.
2. Check the result in your browser and run the [project checks](development.md#validation). In PowerShell, use `npm.cmd` in place of `npm` if needed.
3. In **Source Control**, read the diff, then stage and commit your changes. Publish the branch to your fork and open a pull request back to the original repo's `main` branch. Say what changed and how you checked it so a maintainer can review it.

A good first prompt for Copilot Chat:

> Read `AGENTS.md` and `docs/development.md`. I'm new to coding. Help me find where this page's text comes from and explain how I'd change it. Don't edit anything yet.
