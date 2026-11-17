/* ============================================================
   Git & GitHub guide — interactions
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. Data
     ---------------------------------------------------------- */

  const CATEGORIES = {
    setup:    { label: 'Git · Setup',     gh: false },
    everyday: { label: 'Git · Everyday',  gh: false },
    branch:   { label: 'Git · Branching', gh: false },
    undo:     { label: 'Git · Undo',      gh: false },
    remote:   { label: 'Git · Remotes',   gh: false },
    ghcli:    { label: 'GitHub CLI',      gh: true  },
    web:      { label: 'GitHub Web',      gh: true  }
  };

  const COMMANDS = [
    /* ---------- Git: setup ---------- */
    { cat: 'setup', cmd: 'git --version', title: 'Check your Git version',
      desc: 'Confirms Git is installed and shows which release you are running.', tags: ['local'] },
    { cat: 'setup', cmd: 'git config --global user.name "Your Name"', title: 'Set your name',
      desc: 'The name that will be attached to every commit you create.', tags: ['config'] },
    { cat: 'setup', cmd: 'git config --global user.email "you@example.com"', title: 'Set your email',
      desc: 'Use the same email as your GitHub account so commits are linked to you.', tags: ['config'] },
    { cat: 'setup', cmd: 'git config --global init.defaultBranch main', title: 'Default branch name',
      desc: 'Makes “main” the starting branch of every new repository.', tags: ['config'] },
    { cat: 'setup', cmd: 'git config --list', title: 'Inspect configuration',
      desc: 'Prints every setting Git currently uses, from global and local scopes.', tags: ['config'] },
    { cat: 'setup', cmd: 'git init', title: 'Start a repository',
      desc: 'Turns the current folder into a Git repository by creating a hidden .git folder.', tags: ['local'] },
    { cat: 'setup', cmd: 'git clone https://github.com/owner/repo.git', title: 'Copy a remote repository',
      desc: 'Downloads the project with its full history and connects it to the remote.', tags: ['network'] },
    { cat: 'setup', cmd: 'git help <command>', title: 'Read the manual',
      desc: 'Opens the built-in documentation for any command, e.g. git help commit.', tags: ['docs'] },

    /* ---------- Git: everyday ---------- */
    { cat: 'everyday', cmd: 'git status', title: 'See what changed',
      desc: 'Lists modified, staged and untracked files — the command you run most often.', tags: ['daily'] },
    { cat: 'everyday', cmd: 'git status -s', title: 'Short status',
      desc: 'A compact two-column view of the same information.', tags: ['daily'] },
    { cat: 'everyday', cmd: 'git add <file>', title: 'Stage one file',
      desc: 'Places a file in the staging area, ready for the next commit.', tags: ['daily'] },
    { cat: 'everyday', cmd: 'git add .', title: 'Stage everything',
      desc: 'Stages all new and modified files from the current folder down.', tags: ['daily'] },
    { cat: 'everyday', cmd: 'git add -p', title: 'Stage parts of a file',
      desc: 'Lets you accept or skip individual hunks so each commit stays focused.', tags: ['advanced'] },
    { cat: 'everyday', cmd: 'git commit -m "Describe the change"', title: 'Save a snapshot',
      desc: 'Records the staged changes in history with a short message.', tags: ['daily'] },
    { cat: 'everyday', cmd: 'git commit -am "Describe the change"', title: 'Stage tracked files and commit',
      desc: 'Skips git add for files Git already tracks. New files are not included.', tags: ['shortcut'] },
    { cat: 'everyday', cmd: 'git diff', title: 'See unstaged changes',
      desc: 'Shows line-by-line what you changed but have not staged yet.', tags: ['review'] },
    { cat: 'everyday', cmd: 'git diff --staged', title: 'See staged changes',
      desc: 'Shows exactly what will be included in the next commit.', tags: ['review'] },
    { cat: 'everyday', cmd: 'git log --oneline', title: 'Browse history',
      desc: 'Lists commits one line each: short hash and message.', tags: ['history'] },
    { cat: 'everyday', cmd: 'git log --oneline --graph --decorate --all', title: 'Visualise branches',
      desc: 'Draws the commit graph with branch and tag labels — great for orientation.', tags: ['history'] },
    { cat: 'everyday', cmd: 'git show <commit>', title: 'Inspect a commit',
      desc: 'Shows the author, date, message and full diff of a single commit.', tags: ['history'] },
    { cat: 'everyday', cmd: 'git blame <file>', title: 'Who changed that line?',
      desc: 'Annotates each line with the commit and author that last touched it.', tags: ['history'] },

    /* ---------- Git: branching ---------- */
    { cat: 'branch', cmd: 'git branch', title: 'List local branches',
      desc: 'The current branch is marked with an asterisk.', tags: ['local'] },
    { cat: 'branch', cmd: 'git branch -a', title: 'List all branches',
      desc: 'Includes remote-tracking branches such as origin/main.', tags: ['local'] },
    { cat: 'branch', cmd: 'git switch -c feature/login', title: 'Create and switch',
      desc: 'Starts a new branch from your current commit and moves you onto it.', tags: ['daily'] },
    { cat: 'branch', cmd: 'git switch main', title: 'Switch branch',
      desc: 'Moves HEAD and your files to an existing branch.', tags: ['daily'] },
    { cat: 'branch', cmd: 'git merge feature/login', title: 'Merge a branch',
      desc: 'Combines another branch into the one you are currently on.', tags: ['history'] },
    { cat: 'branch', cmd: 'git rebase main', title: 'Rebase onto main',
      desc: 'Replays your commits on top of main for a clean, linear history.', tags: ['advanced'] },
    { cat: 'branch', cmd: 'git branch -d feature/login', title: 'Delete a merged branch',
      desc: 'Removes the branch locally once its work is safely merged.', tags: ['cleanup'] },
    { cat: 'branch', cmd: 'git cherry-pick 3f9c1a2', title: 'Copy one commit',
      desc: 'Applies a single commit from another branch onto the current one.', tags: ['advanced'] },
    { cat: 'branch', cmd: 'git stash push -m "work in progress"', title: 'Pause your work',
      desc: 'Sets uncommitted changes aside so you can switch tasks or branches cleanly.', tags: ['handy'] },
    { cat: 'branch', cmd: 'git stash pop', title: 'Resume stashed work',
      desc: 'Re-applies the most recent stash and removes it from the stash list.', tags: ['handy'] },
    { cat: 'branch', cmd: 'git tag -a v1.0.0 -m "Release 1.0.0"', title: 'Tag a release',
      desc: 'Attaches a permanent, annotated label to the current commit.', tags: ['release'] },

    /* ---------- Git: undo ---------- */
    { cat: 'undo', cmd: 'git restore <file>', title: 'Discard local edits',
      desc: 'Resets a file to its last committed version. Uncommitted changes are lost.', tags: ['undo'], danger: true },
    { cat: 'undo', cmd: 'git restore --staged <file>', title: 'Unstage a file',
      desc: 'Removes a file from the staging area but keeps the edits in your working copy.', tags: ['undo'] },
    { cat: 'undo', cmd: 'git reset --soft HEAD~1', title: 'Undo the last commit, keep changes staged',
      desc: 'Moves HEAD back one commit while leaving the changes ready to re-commit.', tags: ['undo'] },
    { cat: 'undo', cmd: 'git reset HEAD~1', title: 'Undo the last commit, keep the files',
      desc: 'Moves HEAD back one commit and unstages the changes, but does not delete them.', tags: ['undo'] },
    { cat: 'undo', cmd: 'git reset --hard 3f9c1a2', title: 'Reset to a commit',
      desc: 'Moves the branch and rewrites your working files to match that commit.', tags: ['rewind'], danger: true },
    { cat: 'undo', cmd: 'git revert 3f9c1a2', title: 'Safely undo a pushed commit',
      desc: 'Creates a new commit that reverses an earlier one — safe for shared branches.', tags: ['shared'] },
    { cat: 'undo', cmd: 'git clean -n', title: 'Preview untracked cleanup',
      desc: 'Lists untracked files that would be deleted, without deleting anything.', tags: ['preview'] },
    { cat: 'undo', cmd: 'git clean -fd', title: 'Delete untracked files',
      desc: 'Permanently removes untracked files and folders. Git cannot restore them.', tags: ['cleanup'], danger: true },
    { cat: 'undo', cmd: 'git reflog', title: 'Find lost commits',
      desc: 'Shows every place HEAD has pointed — your safety net after a bad reset.', tags: ['rescue'] },
    { cat: 'undo', cmd: 'git commit --amend', title: 'Fix the latest commit',
      desc: 'Edits the message or adds staged changes to the last commit. Avoid after pushing.', tags: ['rewrite'] },

    /* ---------- Git: remotes ---------- */
    { cat: 'remote', cmd: 'git remote -v', title: 'List remotes',
      desc: 'Shows the URLs Git uses for fetch and push, usually named origin.', tags: ['network'] },
    { cat: 'remote', cmd: 'git remote add origin https://github.com/you/repo.git', title: 'Connect a remote',
      desc: 'Links your local repository to a repository on GitHub.', tags: ['network'] },
    { cat: 'remote', cmd: 'git remote set-url origin git@github.com:you/repo.git', title: 'Change the remote URL',
      desc: 'Points origin somewhere else — for example from HTTPS to SSH.', tags: ['network'] },
    { cat: 'remote', cmd: 'git fetch origin', title: 'Download without merging',
      desc: 'Brings new commits and branches into your local copy of the remote.', tags: ['network'] },
    { cat: 'remote', cmd: 'git pull', title: 'Fetch and merge',
      desc: 'Downloads the latest changes and merges them into your current branch.', tags: ['daily'] },
    { cat: 'remote', cmd: 'git pull --rebase', title: 'Fetch and replay',
      desc: 'Pulls the remote changes and puts your local commits on top instead of merging.', tags: ['advanced'] },
    { cat: 'remote', cmd: 'git push', title: 'Upload your commits',
      desc: 'Sends the current branch’s new commits to its remote counterpart.', tags: ['daily'] },
    { cat: 'remote', cmd: 'git push -u origin main', title: 'Push and set upstream',
      desc: 'Pushes main for the first time and remembers origin/main for future pushes.', tags: ['first push'] },
    { cat: 'remote', cmd: 'git push origin --delete feature/login', title: 'Delete a remote branch',
      desc: 'Removes the branch on GitHub after it has been merged.', tags: ['cleanup'] },
    { cat: 'remote', cmd: 'git clone --depth 1 https://github.com/owner/repo.git', title: 'Shallow clone',
      desc: 'Downloads only the latest commit — much faster for huge repositories.', tags: ['shortcut'] },

    /* ---------- GitHub CLI ---------- */
    { cat: 'ghcli', cmd: 'gh auth login', title: 'Sign in to GitHub',
      desc: 'Authenticates the GitHub CLI through the browser or a personal access token.', tags: ['setup'] },
    { cat: 'ghcli', cmd: 'gh auth status', title: 'Check your session',
      desc: 'Shows which GitHub account is active and which permissions it has.', tags: ['setup'] },
    { cat: 'ghcli', cmd: 'gh repo create my-project --public --clone', title: 'Create a repository',
      desc: 'Creates it on GitHub and clones it to your machine in one step.', tags: ['repos'] },
    { cat: 'ghcli', cmd: 'gh repo clone owner/repo', title: 'Clone with a shorthand',
      desc: 'Clones using owner/repo instead of the full URL.', tags: ['repos'] },
    { cat: 'ghcli', cmd: 'gh repo fork', title: 'Fork a repository',
      desc: 'Copies the current repository into your account and adds it as a remote.', tags: ['repos'] },
    { cat: 'ghcli', cmd: 'gh pr create --title "Add login page" --body "Why this change"', title: 'Open a pull request',
      desc: 'Pushes your branch and opens a pull request against the base branch.', tags: ['pull requests'] },
    { cat: 'ghcli', cmd: 'gh pr list', title: 'List pull requests',
      desc: 'Shows open PRs with their numbers, titles, branches and authors.', tags: ['pull requests'] },
    { cat: 'ghcli', cmd: 'gh pr checkout 42', title: 'Check out a pull request',
      desc: 'Fetches PR #42 and switches your working copy to its branch for testing.', tags: ['pull requests'] },
    { cat: 'ghcli', cmd: 'gh pr view 42 --web', title: 'Open a PR in the browser',
      desc: 'Jumps straight to the pull request page for discussion and review.', tags: ['pull requests'] },
    { cat: 'ghcli', cmd: 'gh pr review 42 --approve', title: 'Approve a pull request',
      desc: 'Submits an approving review without leaving the terminal.', tags: ['review'] },
    { cat: 'ghcli', cmd: 'gh pr merge 42 --squash --delete-branch', title: 'Squash-merge a PR',
      desc: 'Merges all commits into one and removes the remote branch afterwards.', tags: ['merge'] },
    { cat: 'ghcli', cmd: 'gh issue create --title "Bug: save button fails" --body "Steps to reproduce…"', title: 'Create an issue',
      desc: 'Opens a new issue with a title and description.', tags: ['issues'] },
    { cat: 'ghcli', cmd: 'gh issue list --assignee @me', title: 'My issues',
      desc: 'Lists issues currently assigned to you.', tags: ['issues'] },
    { cat: 'ghcli', cmd: 'gh issue close 12', title: 'Close an issue',
      desc: 'Marks an issue as completed and leaves a comment.', tags: ['issues'] },
    { cat: 'ghcli', cmd: 'gh release create v1.0.0 --generate-notes', title: 'Publish a release',
      desc: 'Creates a release from a tag and writes notes from merged pull requests.', tags: ['releases'] },
    { cat: 'ghcli', cmd: 'gh workflow list', title: 'List CI workflows',
      desc: 'Shows the GitHub Actions workflows defined in the repository.', tags: ['actions'] },
    { cat: 'ghcli', cmd: 'gh run watch', title: 'Watch a workflow run',
      desc: 'Follows a live Actions run in the terminal until it succeeds or fails.', tags: ['actions'] },
    { cat: 'ghcli', cmd: 'gh api repos/{owner}/{repo}', title: 'Call the GitHub API',
      desc: 'Queries any REST endpoint with your credentials, printed as JSON.', tags: ['api'] },

    /* ---------- GitHub on the web ---------- */
    { cat: 'web', feature: true, cmd: 'Fork', title: 'Fork a repository',
      desc: 'Copies someone else’s repository into your account so you can experiment freely.', tags: ['collaboration'] },
    { cat: 'web', feature: true, cmd: 'Pull requests', title: 'Propose and review changes',
      desc: 'Discuss a branch line by line, request reviews, run checks and merge when ready.', tags: ['review'] },
    { cat: 'web', feature: true, cmd: 'Issues', title: 'Track work',
      desc: 'Bugs, ideas and tasks with labels, assignees, milestones and saved searches.', tags: ['planning'] },
    { cat: 'web', feature: true, cmd: 'Actions', title: 'Automate builds and tests',
      desc: 'Run CI/CD workflows on every push, pull request, schedule or manual trigger.', tags: ['automation'] },
    { cat: 'web', feature: true, cmd: 'Projects', title: 'Organise a roadmap',
      desc: 'Kanban boards and tables that link directly to issues and pull requests.', tags: ['planning'] },
    { cat: 'web', feature: true, cmd: 'Releases', title: 'Package versions',
      desc: 'Attach binaries and changelogs to tags so users can download a stable build.', tags: ['release'] },
    { cat: 'web', feature: true, cmd: 'Pages', title: 'Host a static site',
      desc: 'Publish HTML, CSS and JavaScript straight from a repository — free hosting.', tags: ['hosting'] },
    { cat: 'web', feature: true, cmd: 'Codespaces', title: 'Code in the cloud',
      desc: 'Starts a ready-to-use development environment in the browser or VS Code.', tags: ['cloud'] },
    { cat: 'web', feature: true, cmd: 'Branch protection', title: 'Guard the main branch',
      desc: 'Require reviews and passing checks before anything can merge into main.', tags: ['security'] },
    { cat: 'web', feature: true, cmd: 'Dependabot', title: 'Keep dependencies patched',
      desc: 'Opens automatic pull requests for updates and flags known vulnerabilities.', tags: ['security'] },
    { cat: 'web', feature: true, cmd: 'Discussions', title: 'Talk beyond issues',
      desc: 'Threaded Q&A and community conversations, separate from the bug tracker.', tags: ['community'] },
    { cat: 'web', feature: true, cmd: 'Organizations', title: 'Manage a team',
      desc: 'Group people and repositories with roles, teams, and fine-grained permissions.', tags: ['admin'] }
  ];

  /* ----------------------------------------------------------
     2. Small helpers
     ---------------------------------------------------------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  const COPY_ICON = `
    <svg class="h-4 w-4 group-data-[copied=true]:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>`;
  const CHECK_ICON = `
    <svg class="hidden h-4 w-4 group-data-[copied=true]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5"/>
    </svg>`;

  const CARD_CLASS = 'flex min-w-0 flex-col gap-3.5 rounded-xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-orange-400/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-night-900 dark:hover:border-orange-400/30 dark:hover:shadow-black/40';
  const CODE_CLASS = 'block min-w-0 flex-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-2 font-mono text-xs leading-relaxed whitespace-pre text-orange-700 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-white/10 dark:bg-white/5 dark:text-orange-300';
  const COPY_BTN_CLASS = 'group inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-400 transition hover:border-orange-400/40 hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 data-[copied=true]:border-emerald-500/40 data-[copied=true]:bg-emerald-500/10 data-[copied=true]:text-emerald-600 dark:border-white/10 dark:bg-night-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-orange-300 dark:data-[copied=true]:text-emerald-400';
  const TAG_CLASS = 'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold lowercase tracking-wide';

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Fallback for older browsers or non-secure contexts.
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      return ok;
    }
  }

  function flashCopied(button) {
    button.dataset.copied = 'true';
    button.setAttribute('aria-label', 'Copied to clipboard');
    window.setTimeout(() => {
      button.dataset.copied = 'false';
      button.setAttribute('aria-label', button.dataset.originalLabel || 'Copy command');
    }, 1600);
  }

  /* ----------------------------------------------------------
     3. Command explorer
     ---------------------------------------------------------- */

  const grid = $('#command-grid');
  const searchInput = $('#command-search');
  const filters = $('#command-filters');
  const countEl = $('#result-count');
  const emptyEl = $('#empty-state');

  let activeCategory = 'all';
  let query = '';

  function cardHTML(item, index) {
    const category = CATEGORIES[item.cat];
    const isFeature = Boolean(item.feature);
    const catTone = category.gh
      ? 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-300'
      : 'border-orange-500/25 bg-orange-500/10 text-orange-700 dark:border-orange-400/30 dark:bg-orange-400/10 dark:text-orange-300';

    const searchBlob = [
      item.cmd, item.title, item.desc, item.tags.join(' '), category.label
    ].join(' ').toLowerCase();

    const tags = [
      `<span class="${TAG_CLASS} ${catTone}">${escapeHTML(category.label)}</span>`,
      ...item.tags.map((tag) => `<span class="${TAG_CLASS} border-slate-200 bg-slate-100 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">${escapeHTML(tag)}</span>`),
      item.danger ? `<span class="${TAG_CLASS} border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300">destructive</span>` : ''
    ].join('');

    return `
      <article data-cmd data-cats="${item.cat}" data-search="${escapeHTML(searchBlob)}" class="${CARD_CLASS}">
        <div class="flex items-start justify-between gap-2.5">
          <code class="${CODE_CLASS}"><span class="${isFeature ? 'text-violet-500 dark:text-violet-400' : 'text-slate-400'}">${isFeature ? '◆' : '$'}</span> ${escapeHTML(item.cmd)}</code>
          ${isFeature ? '' : `
            <button type="button" class="${COPY_BTN_CLASS}" data-copy-index="${index}"
              data-original-label="Copy command: ${escapeHTML(item.cmd)}"
              aria-label="Copy command: ${escapeHTML(item.cmd)}">
              ${COPY_ICON}${CHECK_ICON}
            </button>`}
        </div>
        <div>
          <h3 class="text-sm font-semibold text-slate-900 dark:text-white">${escapeHTML(item.title)}</h3>
          <p class="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">${escapeHTML(item.desc)}</p>
        </div>
        <div class="mt-auto flex flex-wrap items-center gap-1.5 pt-0.5">${tags}</div>
      </article>`;
  }

  function renderCommands() {
    if (!grid) return;
    grid.innerHTML = COMMANDS.map(cardHTML).join('');

    grid.addEventListener('click', async (event) => {
      const button = event.target.closest('[data-copy-index]');
      if (!button) return;
      const item = COMMANDS[Number(button.dataset.copyIndex)];
      if (!item) return;
      const ok = await copyText(item.cmd);
      if (ok) flashCopied(button);
    });

    applyFilter();
  }

  function applyFilter() {
    if (!grid) return;
    const cards = $$('[data-cmd]', grid);
    let visible = 0;

    cards.forEach((card) => {
      const matchesCategory =
        activeCategory === 'all' || card.dataset.cats === activeCategory;
      const matchesQuery = !query || card.dataset.search.includes(query);
      const show = matchesCategory && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (emptyEl) emptyEl.classList.toggle('hidden', visible !== 0);

    if (countEl) {
      if (activeCategory === 'all' && !query) {
        countEl.textContent = `${COMMANDS.length} commands and features — ready to copy.`;
      } else {
        const label = activeCategory === 'all' ? 'command' : CATEGORIES[activeCategory].label;
        const suffix = visible === 1 ? '' : 's';
        countEl.textContent = `${visible} result${suffix} for ${label}${query ? ` matching “${query}”` : ''}.`;
      }
    }
  }

  function setCategory(category) {
    activeCategory = category;
    $$('[data-filter]', filters).forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === category));
    });
    applyFilter();
  }

  if (filters) {
    filters.addEventListener('click', (event) => {
      const chip = event.target.closest('[data-filter]');
      if (chip) setCategory(chip.dataset.filter);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      query = searchInput.value.trim().toLowerCase();
      applyFilter();
    });

    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        searchInput.value = '';
        query = '';
        applyFilter();
        searchInput.blur();
      }
    });
  }

  // Press "/" anywhere to jump to the search box.
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    const typing = target instanceof HTMLElement && (
      target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable
    );
    if (typing || !searchInput) return;
    event.preventDefault();
    searchInput.focus();
  });

  renderCommands();

  /* ----------------------------------------------------------
     4. Copy the quick-start block
     ---------------------------------------------------------- */

  const QUICKSTART = [
    'git config --global user.name "Your Name"',
    'git config --global user.email "you@example.com"',
    'git init',
    'git add .',
    'git commit -m "Initial commit"',
    'git remote add origin https://github.com/you/repo.git',
    'git branch -M main',
    'git push -u origin main'
  ].join('\n');

  const quickstartButton = $('[data-copy-block="quickstart"]');
  if (quickstartButton) {
    quickstartButton.dataset.originalLabel = 'Copy quick-start commands';
    quickstartButton.addEventListener('click', async () => {
      const ok = await copyText(QUICKSTART);
      if (ok) flashCopied(quickstartButton);
    });
  }

  /* ----------------------------------------------------------
     5. Theme toggle
     ---------------------------------------------------------- */

  const themeToggle = $('#theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (err) { /* ignore */ }
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
    });

    themeToggle.setAttribute(
      'aria-label',
      document.documentElement.classList.contains('dark')
        ? 'Switch to light theme'
        : 'Switch to dark theme'
    );
  }

  /* ----------------------------------------------------------
     6. Mobile menu
     ---------------------------------------------------------- */

  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const menuIcon = $('#icon-menu');
  const closeIcon = $('#icon-close');

  function setMenuIcon(isOpen) {
    if (!menuIcon || !closeIcon) return;
    menuIcon.classList.toggle('hidden', isOpen);
    closeIcon.classList.toggle('hidden', !isOpen);
  }

  function closeMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    setMenuIcon(false);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.toggle('hidden');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      setMenuIcon(isOpen);
    });

    $$('.mobile-link', mobileMenu).forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /* ----------------------------------------------------------
     7. Reading progress + back to top
     ---------------------------------------------------------- */

  const progressBar = $('#progress-bar');
  const backToTop = $('#back-to-top');

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = height > 0 ? Math.min(scrollTop / height, 1) : 0;

    if (progressBar) progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    if (backToTop) backToTop.dataset.show = String(scrollTop > 700);
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      onScroll();
      ticking = false;
    });
  }, { passive: true });

  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------
     8. Scroll spy for the nav
     ---------------------------------------------------------- */

  const navLinks = $$('.nav-link');
  const sections = $$('main section[id]');

  if ('IntersectionObserver' in window && navLinks.length && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${id}`) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach((section) => spy.observe(section));
  }

  /* ----------------------------------------------------------
     9. Reveal on scroll
     ---------------------------------------------------------- */

  const reveals = $$('[data-reveal]');

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reveal-ready');

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* ----------------------------------------------------------
     10. Niceties
     ---------------------------------------------------------- */

  // Close the FAQ item that is open when another one is opened.
  const faqs = $$('#faq details');
  faqs.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqs.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // Update the year in the footer if one is ever added.
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
