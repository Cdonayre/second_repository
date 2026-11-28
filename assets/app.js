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
     1b. Language (English / Spanish)
     ---------------------------------------------------------- */

  const LANG_KEY = 'language';
  let lang = 'en';
  try {
    lang = localStorage.getItem(LANG_KEY) === 'es' ? 'es' : 'en';
  } catch (err) { /* storage can be unavailable on file:// */ }

  // Static strings. English stays in the markup; only Spanish lives here.
  const ES = {
    'page.title': 'Git y GitHub — La guía práctica',
    'page.description': 'Una guía clara y práctica sobre Git y GitHub: qué es cada uno, en qué se diferencian y los comandos básicos que usarás de verdad.',
    'header.brandAria': 'Guía de Git y GitHub — volver arriba',
    'header.tagline': 'La guía práctica',
    'header.themeTitle': 'Cambiar tema',
    'nav.mainAria': 'Navegación principal',
    'nav.mobileAria': 'Navegación móvil',
    'nav.compare': 'Comparar',
    'nav.commands': 'Comandos',
    'nav.workflow': 'Flujo de trabajo',
    'nav.faq': 'Preguntas',
    'mobile.git': '¿Qué es Git?',
    'mobile.github': '¿Qué es GitHub?',
    'mobile.compare': 'Git frente a GitHub',
    'mobile.commands': 'Explorador de comandos',
    'mobile.workflow': 'Cómo trabajan juntos',
    'mobile.faq': 'Preguntas frecuentes',

    'hero.badge': 'Control de versiones, explicado sin jerga',
    'hero.titleA': 'Git registra tu código.',
    'hero.titleB': 'GitHub lo comparte.',
    'hero.intro': 'Uno es una herramienta que registra cada cambio que haces. El otro es la plataforma donde los equipos guardan, revisan y publican ese trabajo. Aquí verás cómo encajan y los comandos que usarás cada día.',
    'hero.ctaPrimary': 'Explora los comandos',
    'hero.ctaSecondary': 'Git frente a GitHub',
    'hero.note': 'Ideal para principiantes · todos los comandos se pueden copiar',
    'stats.gitReleased': 'Lanzamiento de Git',
    'stats.githubLaunched': 'Lanzamiento de GitHub',
    'stats.developers': 'Desarrolladores en GitHub',
    'stats.internet': 'Internet que necesita Git',
    'stats.internetValue': 'Ninguna',

    'git.eyebrow': 'La herramienta',
    'git.heading': '¿Qué es Git?',
    'git.introStrong': 'Git es un sistema de control de versiones gratuito y de código abierto.',
    'git.introBody': 'Se ejecuta en tu ordenador, vigila los archivos de un proyecto y registra una instantánea completa cada vez que haces un commit. Si algo se rompe, puedes volver a cualquier instantánea anterior.',
    'git.history': 'Linus Torvalds lo creó en 2005 para gestionar el núcleo de Linux y hoy es el estándar de los equipos de software. Git es distribuido: cada clon contiene el historial completo, así que puedes hacer commits, crear ramas y consultar el pasado sin ninguna conexión.',
    'git.calloutStrong': 'Git no necesita cuenta ni servidor.',
    'git.calloutBody': 'Es software que instalas, como un editor de texto. GitHub es opcional.',
    'git.download': 'Descarga Git en git-scm.com',
    'git.card1Title': 'Cada cambio es una instantánea',
    'git.card1Body': 'Un commit guarda cómo era el proyecto en ese momento, quién lo hizo, cuándo y por qué. Nada se pierde sin que te des cuenta.',
    'git.card2Title': 'Crea ramas sin miedo',
    'git.card2Body': 'Las ramas son punteros baratos, así que puedes probar una idea aparte y fusionarla solo si funciona. Main se mantiene estable.',
    'git.card3Title': 'Rápido y local',
    'git.card3BodyA': 'La mayoría de los comandos solo leen la carpeta',
    'git.card3BodyB': 'de tu disco. Status, diff y log responden al instante, incluso en un avión.',
    'git.card4Title': 'Deshacer seguro, por diseño',
    'git.card4Body': 'Revierte un commit, restaura un archivo o encuentra un commit «perdido» con el reflog. El historial es un registro, no una trampa.',
    'git.commitLabel': 'Qué es realmente un commit',
    'git.part1': 'instantánea',
    'git.part2': 'mensaje',
    'git.part3': 'autor',
    'git.part4': 'commit padre',

    'github.eyebrow': 'La plataforma',
    'github.heading': '¿Qué es GitHub?',
    'github.introStrong': 'GitHub es una plataforma en la nube para alojar repositorios Git y colaborar en software.',
    'github.introBody': 'Se fundó en 2008 y pertenece a Microsoft desde 2018. Subes allí tu historial Git local y tu equipo obtiene un hogar compartido para el código, las revisiones, las incidencias y la automatización.',
    'github.underHoodA': 'GitHub',
    'github.underHoodEm': 'usa',
    'github.underHoodB': 'Git por dentro. Sin Git no habría historial que alojar, pero sin GitHub Git seguiría funcionando perfectamente en tu portátil.',
    'github.card1Body': 'Propón una rama, coméntala línea a línea, ejecuta comprobaciones automáticas y fusiona cuando el equipo esté de acuerdo. Es la función insignia de GitHub.',
    'github.card2Title': 'Incidencias y proyectos',
    'github.card2Body': 'Sigue errores, ideas y tareas con etiquetas, responsables e hitos, y organízalos en tableros y hojas de ruta.',
    'github.card3Body': 'Ejecuta pruebas, compilaciones y despliegues automáticamente en cada envío o pull request: CI/CD sin salir de la plataforma.',
    'github.card4Title': 'Pages, Codespaces y seguridad',
    'github.card4Body': 'Aloja un sitio gratis, abre un entorno de desarrollo en la nube en segundos y recibe alertas automáticas de dependencias vulnerables y secretos filtrados.',
    'github.calloutStrong': 'Mucho más que un alojamiento de código:',
    'github.calloutBody': 'GitHub también tiene búsqueda de código, Gists, Discussions, Sponsors, wikis, descargas de versiones y asistencia con IA.',
    'github.accountKey': 'cuenta',
    'github.accountValue': 'Obligatoria',
    'github.connectionKey': 'conexión',
    'github.connectionValue': 'Necesaria para sincronizar',
    'github.priceKey': 'precio',
    'github.priceValue': 'Plan gratuito + planes de pago',
    'github.alternativesKey': 'alternativas',
    'github.createAccount': 'Crea una cuenta gratuita en github.com',

    'compare.eyebrow': 'Cara a cara',
    'compare.heading': 'Git frente a GitHub',
    'compare.intro': 'No compiten ni son lo mismo. Uno es el motor; el otro es el taller donde se reúnen los equipos.',
    'compare.aspect': 'Aspecto',
    'compare.row1Label': 'Qué es',
    'compare.row1GitA': 'Un',
    'compare.row1GitStrong': 'sistema',
    'compare.row1GitB': 'de control de versiones (software)',
    'compare.row1HubA': 'Una',
    'compare.row1HubStrong': 'plataforma',
    'compare.row1HubB': 'de alojamiento y colaboración (servicio)',
    'compare.row2Label': 'Creado por',
    'compare.row2Hub': 'Fundado en 2008; Microsoft desde 2018',
    'compare.row3Label': 'Dónde se ejecuta',
    'compare.row3Git': 'En tu ordenador',
    'compare.row3Hub': 'En la nube, en github.com',
    'compare.row4Label': 'Necesita internet',
    'compare.no': 'No',
    'compare.row4Git': '— totalmente sin conexión',
    'compare.yes': 'Sí',
    'compare.row4Hub': '— para sincronizar y colaborar',
    'compare.row5Label': 'Cuenta necesaria',
    'compare.row6Label': 'Unidad principal',
    'compare.row6GitA': 'El',
    'compare.row6HubA': 'El',
    'compare.row7Label': 'Interfaz',
    'compare.row7Git': 'Terminal y muchos clientes gráficos',
    'compare.row7HubA': 'Sitio web, aplicación de escritorio,',
    'compare.row7HubB': 'CLI, API',
    'compare.row8Label': 'Coste',
    'compare.row8Git': 'Gratis y de código abierto (GPLv2)',
    'compare.row8Hub': 'Plan gratuito; planes de pago para equipos',
    'compare.row9Label': '¿Puede trabajar solo?',
    'compare.row9Git': 'Sí — GitHub es opcional',
    'compare.row9Hub': 'No — depende de Git',
    'compare.card1Label': 'Regla general',
    'compare.card1A': 'Git es el',
    'compare.card1StrongA': 'motor',
    'compare.card1B': '. GitHub es el',
    'compare.card1StrongB': 'garaje',
    'compare.card1C': 'donde se reúne el equipo.',
    'compare.card2Label': 'No es la única opción',
    'compare.card2Body': 'GitLab, Bitbucket, Gitea y Codeberg también alojan repositorios Git. Git sigue siendo el mismo.',
    'compare.card3Label': 'Recuerda',
    'compare.card3Body': 'Un commit es local hasta que lo envías. GitHub solo ve lo que tú le mandas.',

    'commands.eyebrow': 'Hoja de trucos',
    'commands.heading': 'El explorador de comandos',
    'commands.intro': 'Los comandos que la gente usa de verdad. Busca por palabra clave, filtra por categoría y pulsa copiar para pegarlos en tu terminal.',
    'commands.searchLabel': 'Buscar comandos',
    'commands.searchPlaceholder': 'Buscar: commit, rama, push, pull request…',
    'commands.filterAria': 'Filtrar comandos por categoría',
    'commands.emptyState': 'Ningún comando coincide con esa búsqueda. Prueba «rama», «push» o «pull request».',
    'commands.tipLabel': 'consejo',
    'commands.tip1A': 'Usa',
    'commands.tip1B': 'para consultar el manual completo de cualquier comando de aquí.',
    'commands.tip2A': 'El texto entre',
    'commands.tip2B': 'es un marcador de posición: sustitúyelo.',
    'commands.carefulLabel': 'cuidado',
    'commands.destructive': 'destructivo',
    'commands.tip3A': 'Los comandos etiquetados como',
    'commands.tip3B': 'pueden borrar trabajo sin confirmar.',

    'workflow.eyebrow': 'Cómo encaja todo',
    'workflow.heading': 'Cómo trabajan juntos',
    'workflow.intro': 'Git mueve tus cambios por tres etapas locales y GitHub es la cuarta parada, donde tu equipo puede verlos.',
    'workflow.step1Title': 'Directorio de trabajo',
    'workflow.step1Body': 'Editas archivos en el disco.',
    'workflow.step1Code': 'tus archivos',
    'workflow.step2Title': 'Área de preparación',
    'workflow.step2Body': 'Eliges qué entra en la siguiente instantánea.',
    'workflow.step3Title': 'Repositorio local',
    'workflow.step3BodyA': 'Git guarda la instantánea en',
    'workflow.step3BodyB': '.',
    'workflow.step4Title': 'Remoto en GitHub',
    'workflow.step4Body': 'El equipo puede revisar y fusionar.',
    'workflow.loopTitle': 'Un ciclo de colaboración típico',
    'workflow.loop1Strong': 'Clona',
    'workflow.loop1Body': 'el repositorio y crea una rama para tu tarea.',
    'workflow.loop2Strong': 'Haz commits',
    'workflow.loop2Body': 'pequeños y centrados, con mensajes claros.',
    'workflow.loop3Strong': 'Sube',
    'workflow.loop3Body': 'la rama a GitHub.',
    'workflow.loop4Strong': 'Abre un pull request',
    'workflow.loop4Body': 'explicando qué cambió y por qué.',
    'workflow.loop5Strong': 'Revisión',
    'workflow.loop5Body': ': tus compañeros comentan y la CI ejecuta las pruebas.',
    'workflow.loop6Strong': 'Fusiona',
    'workflow.loop6BodyA': ', borra la rama y actualiza',
    'workflow.loop6BodyB': 'localmente.',

    'quickstart.comment1': '# 1. identifícate',
    'quickstart.comment2': '# 2. inicia o copia un proyecto',
    'quickstart.comment3': '# o: git clone https://github.com/you/repo.git',
    'quickstart.comment4': '# 3. guarda tu primera instantánea',
    'quickstart.comment5': '# 4. publícalo en GitHub',
    'copy.quickstart': 'Copiar comandos de inicio rápido',

    'faq.eyebrow': 'Buenas preguntas',
    'faq.heading': 'Preguntas frecuentes',
    'faq.q1': '¿Puedo usar Git sin GitHub?',
    'faq.a1': 'Sí. Git es una herramienta independiente: init, commit, branch y log funcionan sin cuenta ni internet. GitHub solo añade un remoto compartido y herramientas de colaboración. También puedes alojar tu propio remoto con un repositorio desnudo en un servidor, o usar GitLab, Bitbucket o Codeberg.',
    'faq.q2': '¿GitHub es lo mismo que Git?',
    'faq.a2': 'No. Git es el software de control de versiones; GitHub es una empresa y una plataforma que aloja repositorios Git. Piensa en Git como el formato de archivo y el motor, y en GitHub como el lugar donde la gente comparte los archivos.',
    'faq.q3A': '¿Cuál es la diferencia entre',
    'faq.q3B': 'y',
    'faq.q3C': '?',
    'faq.a3A': 'descarga nuevos commits del remoto pero deja tus archivos intactos: sirve para inspeccionar antes de actuar.',
    'faq.a3B': 'es un fetch seguido de una fusión (o de un rebase, con',
    'faq.a3C': '), así que actualiza tu rama al instante.',
    'faq.q4': '¿Fusionar o rebasear? ¿Cuál debería usar?',
    'faq.a4': 'La fusión conserva el historial real y crea un commit de fusión; es la opción segura por defecto en ramas compartidas. El rebase reescribe tus commits sobre otra rama para lograr un historial limpio y lineal: ideal para ordenar una rama local antes de abrir un pull request. Nunca rebasees commits que otras personas ya hayan descargado.',
    'faq.q5': '¿Qué es exactamente un pull request?',
    'faq.a5': 'Un pull request (PR) es una función de GitHub, no un comando de Git. Subes una rama y pides al proyecto que «incorpore» tus cambios a su rama principal. La página del PR muestra las diferencias, recoge comentarios y revisiones, ejecuta comprobaciones automáticas y, por último, fusiona la rama.',
    'faq.q6A': '¿Qué significa',
    'faq.q6B': '?',
    'faq.a6A': 'es simplemente el apodo que Git da por convención al repositorio remoto del que clonaste o que conectaste.',
    'faq.a6B': 'es el registro local de dónde estaba',
    'faq.a6C': 'en ese remoto la última vez que hiciste fetch.',
    'faq.q7': 'Rompi algo. ¿Puedo deshacerlo?',
    'faq.a7A': 'Normalmente, sí.',
    'faq.a7B': 'descarta los cambios sin confirmar,',
    'faq.a7C': 'deshace de forma segura un commit enviado, y',
    'faq.a7D': 'lista todas las posiciones que ha tenido HEAD: una red de seguridad para commits que parecen perdidos. Solo',
    'faq.a7E': 'y',
    'faq.a7F': 'pueden destruir trabajo sin confirmar.',
    'faq.q8': '¿GitHub es gratis?',
    'faq.a8': 'GitHub tiene un plan gratuito muy completo para particulares, con repositorios públicos y privados ilimitados y una cuota mensual de minutos de Actions. Los planes de pago añaden más almacenamiento, seguridad avanzada y gestión de equipos. Git siempre es gratuito y de código abierto.',

    'footer.brand': 'Git y GitHub — La guía práctica',
    'footer.intro': 'Una página educativa sobre control de versiones y colaboración. Hecha con HTML, Tailwind CSS y JavaScript puro.',
    'footer.learn': 'Aprende',
    'footer.whatGit': '¿Qué es Git?',
    'footer.whatGitHub': '¿Qué es GitHub?',
    'footer.comparison': 'Comparación',
    'footer.practice': 'Practica',
    'footer.commands': 'Comandos',
    'footer.workflow': 'Flujo de trabajo',
    'footer.faq': 'Preguntas frecuentes',
    'footer.officialDocs': 'Documentación oficial',
    'footer.trademark': 'No está afiliado a GitHub, Inc. «Git» y «GitHub» son marcas de sus respectivos propietarios.',
    'footer.madeWith': 'hecho con',
    'backToTop.label': 'Volver arriba'
  };

  const CATEGORIES_ES = {
    setup: 'Git · Configuración',
    everyday: 'Git · Uso diario',
    branch: 'Git · Ramas',
    undo: 'Git · Deshacer',
    remote: 'Git · Remotos',
    ghcli: 'CLI de GitHub',
    web: 'GitHub Web'
  };

  const TAGS_ES = {
    local: 'local',
    config: 'configuración',
    network: 'red',
    docs: 'documentación',
    daily: 'diario',
    advanced: 'avanzado',
    review: 'revisión',
    history: 'historial',
    cleanup: 'limpieza',
    handy: 'práctico',
    release: 'lanzamiento',
    undo: 'deshacer',
    rewind: 'retroceso',
    shared: 'compartido',
    preview: 'vista previa',
    rescue: 'rescate',
    rewrite: 'reescritura',
    'first push': 'primer envío',
    setup: 'configuración',
    repos: 'repositorios',
    'pull requests': 'pull requests',
    merge: 'fusión',
    issues: 'incidencias',
    releases: 'lanzamientos',
    actions: 'acciones',
    api: 'API',
    collaboration: 'colaboración',
    planning: 'planificación',
    automation: 'automatización',
    hosting: 'alojamiento',
    cloud: 'nube',
    security: 'seguridad',
    community: 'comunidad',
    admin: 'administración'
  };

  // Keyed by the command itself, which is unique in the list above.
  const COMMANDS_ES = {
    'git --version': { title: 'Comprobar la versión de Git', desc: 'Confirma que Git está instalado y muestra qué versión estás usando.' },
    'git config --global user.name "Your Name"': { title: 'Establecer tu nombre', desc: 'El nombre que aparecerá en cada commit que crees.' },
    'git config --global user.email "you@example.com"': { title: 'Establecer tu correo electrónico', desc: 'Usa el mismo correo que tu cuenta de GitHub para que los commits se asocien contigo.' },
    'git config --global init.defaultBranch main': { title: 'Nombre de la rama por defecto', desc: 'Hace que «main» sea la rama inicial de cada repositorio nuevo.' },
    'git config --list': { title: 'Inspeccionar la configuración', desc: 'Muestra todos los ajustes que Git usa actualmente, tanto globales como locales.' },
    'git init': { title: 'Iniciar un repositorio', desc: 'Convierte la carpeta actual en un repositorio Git creando una carpeta oculta .git.' },
    'git clone https://github.com/owner/repo.git': { title: 'Copiar un repositorio remoto', desc: 'Descarga el proyecto con todo su historial y lo conecta con el remoto.' },
    'git help <command>': { title: 'Consultar el manual', desc: 'Abre la documentación integrada de cualquier comando, por ejemplo git help commit.' },
    'git status': { title: 'Ver qué ha cambiado', desc: 'Lista los archivos modificados, preparados y sin seguimiento: el comando que más usas.' },
    'git status -s': { title: 'Estado resumido', desc: 'Una vista compacta de dos columnas con la misma información.' },
    'git add <file>': { title: 'Preparar un archivo', desc: 'Coloca un archivo en el área de preparación, listo para el siguiente commit.' },
    'git add .': { title: 'Preparar todo', desc: 'Prepara todos los archivos nuevos y modificados desde la carpeta actual hacia abajo.' },
    'git add -p': { title: 'Preparar partes de un archivo', desc: 'Te permite aceptar u omitir fragmentos individuales para que cada commit sea coherente.' },
    'git commit -m "Describe the change"': { title: 'Guardar una instantánea', desc: 'Registra los cambios preparados en el historial con un mensaje breve.' },
    'git commit -am "Describe the change"': { title: 'Preparar archivos seguidos y hacer commit', desc: 'Omite git add para los archivos que Git ya sigue. Los archivos nuevos no se incluyen.' },
    'git diff': { title: 'Ver cambios sin preparar', desc: 'Muestra línea por línea qué has cambiado pero aún no has preparado.' },
    'git diff --staged': { title: 'Ver cambios preparados', desc: 'Muestra exactamente qué se incluirá en el siguiente commit.' },
    'git log --oneline': { title: 'Explorar el historial', desc: 'Lista los commits, uno por línea: hash corto y mensaje.' },
    'git log --oneline --graph --decorate --all': { title: 'Visualizar las ramas', desc: 'Dibuja el grafo de commits con nombres de ramas y etiquetas: ideal para orientarte.' },
    'git show <commit>': { title: 'Inspeccionar un commit', desc: 'Muestra el autor, la fecha, el mensaje y la diferencia completa de un solo commit.' },
    'git blame <file>': { title: '¿Quién cambió esa línea?', desc: 'Anota cada línea con el commit y el autor que la modificó por última vez.' },
    'git branch': { title: 'Listar ramas locales', desc: 'La rama actual se marca con un asterisco.' },
    'git branch -a': { title: 'Listar todas las ramas', desc: 'Incluye las ramas de seguimiento remoto, como origin/main.' },
    'git switch -c feature/login': { title: 'Crear y cambiar de rama', desc: 'Crea una rama nueva desde tu commit actual y te coloca en ella.' },
    'git switch main': { title: 'Cambiar de rama', desc: 'Mueve HEAD y tus archivos a una rama existente.' },
    'git merge feature/login': { title: 'Fusionar una rama', desc: 'Combina otra rama en la rama en la que estás trabajando.' },
    'git rebase main': { title: 'Rebasear sobre main', desc: 'Repite tus commits sobre main para obtener un historial lineal y limpio.' },
    'git branch -d feature/login': { title: 'Borrar una rama fusionada', desc: 'Elimina la rama localmente una vez que su trabajo se ha fusionado de forma segura.' },
    'git cherry-pick 3f9c1a2': { title: 'Copiar un commit', desc: 'Aplica un commit de otra rama sobre la rama actual.' },
    'git stash push -m "work in progress"': { title: 'Pausar tu trabajo', desc: 'Guarda los cambios sin confirmar para que puedas cambiar de tarea o de rama sin problemas.' },
    'git stash pop': { title: 'Recuperar el trabajo guardado', desc: 'Vuelve a aplicar el stash más reciente y lo elimina de la lista.' },
    'git tag -a v1.0.0 -m "Release 1.0.0"': { title: 'Etiquetar una versión', desc: 'Añade una etiqueta anotada y permanente al commit actual.' },
    'git restore <file>': { title: 'Descartar cambios locales', desc: 'Restablece un archivo a su última versión confirmada. Los cambios sin confirmar se pierden.' },
    'git restore --staged <file>': { title: 'Sacar un archivo del área de preparación', desc: 'Quita un archivo del área de preparación pero conserva los cambios en tu copia de trabajo.' },
    'git reset --soft HEAD~1': { title: 'Deshacer el último commit y mantener los cambios preparados', desc: 'Retrocede HEAD un commit pero deja los cambios listos para volver a confirmar.' },
    'git reset HEAD~1': { title: 'Deshacer el último commit y conservar los archivos', desc: 'Retrocede HEAD un commit y saca los cambios del área de preparación, pero no los borra.' },
    'git reset --hard 3f9c1a2': { title: 'Restablecer hasta un commit', desc: 'Mueve la rama y reescribe tus archivos para que coincidan con ese commit.' },
    'git revert 3f9c1a2': { title: 'Deshacer de forma segura un commit enviado', desc: 'Crea un commit nuevo que invierte uno anterior: seguro en ramas compartidas.' },
    'git clean -n': { title: 'Previsualizar la limpieza de archivos sin seguimiento', desc: 'Lista los archivos sin seguimiento que se borrarían, sin borrar nada.' },
    'git clean -fd': { title: 'Borrar archivos sin seguimiento', desc: 'Elimina permanentemente archivos y carpetas sin seguimiento. Git no puede recuperarlos.' },
    'git reflog': { title: 'Encontrar commits perdidos', desc: 'Muestra todos los lugares por los que ha pasado HEAD: tu red de seguridad tras un reset incorrecto.' },
    'git commit --amend': { title: 'Corregir el último commit', desc: 'Edita el mensaje o añade cambios preparados al último commit. Evítalo después de enviarlo.' },
    'git remote -v': { title: 'Listar remotos', desc: 'Muestra las URL que Git usa para fetch y push, normalmente llamadas origin.' },
    'git remote add origin https://github.com/you/repo.git': { title: 'Conectar un remoto', desc: 'Vincula tu repositorio local con un repositorio de GitHub.' },
    'git remote set-url origin git@github.com:you/repo.git': { title: 'Cambiar la URL del remoto', desc: 'Apunta origin a otra ubicación, por ejemplo de HTTPS a SSH.' },
    'git fetch origin': { title: 'Descargar sin fusionar', desc: 'Trae nuevos commits y ramas a tu copia local del remoto.' },
    'git pull': { title: 'Descargar y fusionar', desc: 'Descarga los últimos cambios y los fusiona en tu rama actual.' },
    'git pull --rebase': { title: 'Descargar y rebasear', desc: 'Trae los cambios del remoto y coloca tus commits locales encima en lugar de fusionar.' },
    'git push': { title: 'Subir tus commits', desc: 'Envía los nuevos commits de la rama actual a su rama remota correspondiente.' },
    'git push -u origin main': { title: 'Enviar y establecer el upstream', desc: 'Envía main por primera vez y recuerda origin/main para futuros envíos.' },
    'git push origin --delete feature/login': { title: 'Borrar una rama remota', desc: 'Elimina la rama en GitHub después de que se haya fusionado.' },
    'git clone --depth 1 https://github.com/owner/repo.git': { title: 'Clonado superficial', desc: 'Descarga solo el último commit: mucho más rápido en repositorios enormes.' },
    'gh auth login': { title: 'Iniciar sesión en GitHub', desc: 'Autentica la CLI de GitHub mediante el navegador o un token de acceso personal.' },
    'gh auth status': { title: 'Comprobar tu sesión', desc: 'Muestra qué cuenta de GitHub está activa y qué permisos tiene.' },
    'gh repo create my-project --public --clone': { title: 'Crear un repositorio', desc: 'Lo crea en GitHub y lo clona en tu equipo en un solo paso.' },
    'gh repo clone owner/repo': { title: 'Clonar con una forma abreviada', desc: 'Clona usando owner/repo en lugar de la URL completa.' },
    'gh repo fork': { title: 'Hacer un fork de un repositorio', desc: 'Copia el repositorio actual en tu cuenta y lo añade como remoto.' },
    'gh pr create --title "Add login page" --body "Why this change"': { title: 'Abrir un pull request', desc: 'Sube tu rama y abre un pull request contra la rama base.' },
    'gh pr list': { title: 'Listar pull requests', desc: 'Muestra los PR abiertos con sus números, títulos, ramas y autores.' },
    'gh pr checkout 42': { title: 'Descargar un pull request', desc: 'Obtiene el PR n.º 42 y cambia tu copia de trabajo a su rama para probarlo.' },
    'gh pr view 42 --web': { title: 'Abrir un PR en el navegador', desc: 'Salta directamente a la página del pull request para debatir y revisar.' },
    'gh pr review 42 --approve': { title: 'Aprobar un pull request', desc: 'Envía una revisión de aprobación sin salir de la terminal.' },
    'gh pr merge 42 --squash --delete-branch': { title: 'Fusionar un PR comprimiendo los commits', desc: 'Fusiona todos los commits en uno y elimina después la rama remota.' },
    'gh issue create --title "Bug: save button fails" --body "Steps to reproduce…"': { title: 'Crear una incidencia', desc: 'Abre una incidencia nueva con un título y una descripción.' },
    'gh issue list --assignee @me': { title: 'Mis incidencias', desc: 'Lista las incidencias asignadas a ti.' },
    'gh issue close 12': { title: 'Cerrar una incidencia', desc: 'Marca una incidencia como completada y deja un comentario.' },
    'gh release create v1.0.0 --generate-notes': { title: 'Publicar una versión', desc: 'Crea una versión a partir de una etiqueta y redacta notas con los pull requests fusionados.' },
    'gh workflow list': { title: 'Listar flujos de CI', desc: 'Muestra los flujos de GitHub Actions definidos en el repositorio.' },
    'gh run watch': { title: 'Seguir una ejecución de flujo', desc: 'Sigue en la terminal una ejecución de Actions hasta que termine con éxito o falle.' },
    'gh api repos/{owner}/{repo}': { title: 'Llamar a la API de GitHub', desc: 'Consulta cualquier endpoint REST con tus credenciales y muestra el resultado en JSON.' },
    Fork: { title: 'Hacer un fork de un repositorio', desc: 'Copia el repositorio de otra persona en tu cuenta para que puedas experimentar libremente.' },
    'Pull requests': { title: 'Proponer y revisar cambios', desc: 'Comenta una rama línea a línea, pide revisiones, ejecuta comprobaciones y fusiona cuando todo esté listo.' },
    Issues: { title: 'Seguir el trabajo', desc: 'Errores, ideas y tareas con etiquetas, responsables, hitos y búsquedas guardadas.' },
    Actions: { title: 'Automatizar compilaciones y pruebas', desc: 'Ejecuta flujos de CI/CD en cada envío, pull request, programación o disparo manual.' },
    Projects: { title: 'Organizar una hoja de ruta', desc: 'Tableros Kanban y tablas que se vinculan directamente con incidencias y pull requests.' },
    Releases: { title: 'Empaquetar versiones', desc: 'Adjunta binarios y registros de cambios a las etiquetas para que los usuarios descarguen una versión estable.' },
    Pages: { title: 'Alojar un sitio estático', desc: 'Publica HTML, CSS y JavaScript directamente desde un repositorio: alojamiento gratuito.' },
    Codespaces: { title: 'Programar en la nube', desc: 'Inicia un entorno de desarrollo listo para usar en el navegador o en VS Code.' },
    'Branch protection': { title: 'Proteger la rama principal', desc: 'Exige revisiones y comprobaciones superadas antes de poder fusionar algo en main.' },
    Dependabot: { title: 'Mantener las dependencias actualizadas', desc: 'Abre pull requests automáticos de actualización y avisa de vulnerabilidades conocidas.' },
    Discussions: { title: 'Hablar más allá de las incidencias', desc: 'Preguntas y respuestas por hilos y conversaciones de comunidad, separadas del registro de errores.' },
    Organizations: { title: 'Gestionar un equipo', desc: 'Agrupa personas y repositorios con roles, equipos y permisos detallados.' }
  };

  const UI = {
    en: {
      label: 'Spanish',
      labelAria: 'Translate website to Spanish',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      copyCommand: 'Copy command: ',
      copied: 'Copied to clipboard',
      copyQuickstart: 'Copy quick-start commands',
      destructive: 'destructive',
      resultAll: `${COMMANDS.length} commands and features — ready to copy.`,
      result: (count, label, query) => `${count} result${count === 1 ? '' : 's'} for ${label}${query ? ` matching “${query}”` : ''}.`,
      filterAll: 'All'
    },
    es: {
      label: 'English',
      labelAria: 'Traducir el sitio web al inglés',
      themeLight: 'Cambiar a tema claro',
      themeDark: 'Cambiar a tema oscuro',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      copyCommand: 'Copiar comando: ',
      copied: 'Copiado al portapapeles',
      copyQuickstart: 'Copiar comandos de inicio rápido',
      destructive: 'destructivo',
      resultAll: `${COMMANDS.length} comandos y funcionalidades — listos para copiar.`,
      result: (count, label, query) => `${count} ${count === 1 ? 'resultado' : 'resultados'} para ${label}${query ? ` que coinciden con “${query}”` : ''}.`,
      filterAll: 'Todos'
    }
  };

  function ui(key) {
    return UI[lang][key];
  }

  function translatedText(key, original) {
    return lang === 'es' ? (ES[key] || original) : original;
  }

  function searchKey(value) {
    return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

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
    button.setAttribute('aria-label', ui('copied'));
    window.setTimeout(() => {
      button.dataset.copied = 'false';
      button.setAttribute('aria-label', button.dataset.originalLabel || ui('copyCommand'));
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
  let queryDisplay = '';

  function cardHTML(item, index) {
    const category = CATEGORIES[item.cat];
    const isFeature = Boolean(item.feature);
    const catTone = category.gh
      ? 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-300'
      : 'border-orange-500/25 bg-orange-500/10 text-orange-700 dark:border-orange-400/30 dark:bg-orange-400/10 dark:text-orange-300';

    const es = COMMANDS_ES[item.cmd] || {};
    const title = lang === 'es' ? (es.title || item.title) : item.title;
    const desc = lang === 'es' ? (es.desc || item.desc) : item.desc;
    const categoryLabel = lang === 'es'
      ? (CATEGORIES_ES[item.cat] || category.label)
      : category.label;
    const tagLabels = item.tags.map((tag) => lang === 'es' ? (TAGS_ES[tag] || tag) : tag);

    // Include both languages so search keeps working after a toggle.
    const searchBlob = searchKey([
      item.cmd, item.title, item.desc, item.tags.join(' '), category.label,
      es.title || '', es.desc || '', categoryLabel, tagLabels.join(' ')
    ].join(' '));

    const tags = [
      `<span class="${TAG_CLASS} ${catTone}">${escapeHTML(categoryLabel)}</span>`,
      ...tagLabels.map((tag) => `<span class="${TAG_CLASS} border-slate-200 bg-slate-100 text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">${escapeHTML(tag)}</span>`),
      item.danger ? `<span class="${TAG_CLASS} border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300">${escapeHTML(ui('destructive'))}</span>` : ''
    ].join('');

    const copyLabel = `${ui('copyCommand')}${item.cmd}`;

    return `
      <article data-cmd data-cats="${item.cat}" data-search="${escapeHTML(searchBlob)}" class="${CARD_CLASS}">
        <div class="flex items-start justify-between gap-2.5">
          <code class="${CODE_CLASS}"><span class="${isFeature ? 'text-violet-500 dark:text-violet-400' : 'text-slate-400'}">${isFeature ? '◆' : '$'}</span> ${escapeHTML(item.cmd)}</code>
          ${isFeature ? '' : `
            <button type="button" class="${COPY_BTN_CLASS}" data-copy-index="${index}"
              data-original-label="${escapeHTML(copyLabel)}"
              aria-label="${escapeHTML(copyLabel)}">
              ${COPY_ICON}${CHECK_ICON}
            </button>`}
        </div>
        <div>
          <h3 class="text-sm font-semibold text-slate-900 dark:text-white">${escapeHTML(title)}</h3>
          <p class="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">${escapeHTML(desc)}</p>
        </div>
        <div class="mt-auto flex flex-wrap items-center gap-1.5 pt-0.5">${tags}</div>
      </article>`;
  }

  function renderCommands() {
    if (!grid) return;
    grid.innerHTML = COMMANDS.map(cardHTML).join('');
    applyFilter();
  }

  if (grid) {
    // Bound once: the grid is re-rendered whenever the language changes.
    grid.addEventListener('click', async (event) => {
      const button = event.target.closest('[data-copy-index]');
      if (!button) return;
      const item = COMMANDS[Number(button.dataset.copyIndex)];
      if (!item) return;
      const ok = await copyText(item.cmd);
      if (ok) flashCopied(button);
    });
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
        countEl.textContent = ui('resultAll');
      } else {
        const label = activeCategory === 'all'
          ? (lang === 'es' ? 'comando' : 'command')
          : (lang === 'es' ? (CATEGORIES_ES[activeCategory] || CATEGORIES[activeCategory].label) : CATEGORIES[activeCategory].label);
        countEl.textContent = ui('result')(visible, label, queryDisplay);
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
      queryDisplay = searchInput.value.trim();
      query = searchKey(queryDisplay);
      applyFilter();
    });

    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        searchInput.value = '';
        query = '';
        queryDisplay = '';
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

  /* ----------------------------------------------------------
     3b. Language switching
     ---------------------------------------------------------- */

  const textCache = new WeakMap();
  const attrCaches = {};
  const chipCache = new WeakMap();
  const I18N_ATTRS = ['aria-label', 'title', 'placeholder'];
  const EN_TITLE = 'Git & GitHub — The Practical Guide';
  const EN_DESCRIPTION = 'A clear, practical guide to Git and GitHub: what each one is, how they differ, and the basic commands you will actually use.';

  function updateStaticText() {
    $$('[data-i18n]').forEach((el) => {
      if (!textCache.has(el)) textCache.set(el, el.textContent);
      el.textContent = translatedText(el.dataset.i18n, textCache.get(el));
    });

    I18N_ATTRS.forEach((attr) => {
      const suffix = attr.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
      const dataAttr = `data-i18n-${suffix}`;
      const cache = attrCaches[attr] || (attrCaches[attr] = new WeakMap());
      $$(`[${dataAttr}]`).forEach((el) => {
        if (!cache.has(el)) cache.set(el, el.getAttribute(attr));
        el.setAttribute(attr, translatedText(el.getAttribute(dataAttr), cache.get(el)));
      });
    });
  }

  function updateFilterChips() {
    if (!filters) return;
    $$('[data-filter]', filters).forEach((chip) => {
      if (!chipCache.has(chip)) chipCache.set(chip, chip.textContent);
      const original = chipCache.get(chip);
      const key = chip.dataset.filter;
      chip.textContent = lang === 'es'
        ? (key === 'all' ? ui('filterAll') : (CATEGORIES_ES[key] || original))
        : original;
    });
  }

  function setLanguage(next) {
    lang = next === 'es' ? 'es' : 'en';
    document.documentElement.lang = lang;
    document.title = lang === 'es' ? ES['page.title'] : EN_TITLE;

    const meta = $('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', lang === 'es' ? ES['page.description'] : EN_DESCRIPTION);
    }

    updateStaticText();
    updateFilterChips();
    renderCommands();

    const languageToggle = $('#language-toggle');
    const languageLabel = $('#language-label');
    if (languageLabel) languageLabel.textContent = ui('label');
    if (languageToggle) {
      languageToggle.setAttribute('aria-label', ui('labelAria'));
      languageToggle.setAttribute('title', ui('labelAria'));
    }

    const themeToggle = $('#theme-toggle');
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', ui(
        document.documentElement.classList.contains('dark') ? 'themeLight' : 'themeDark'
      ));
    }

    const menuToggle = $('#menu-toggle');
    if (menuToggle) {
      menuToggle.setAttribute('aria-label', ui(
        menuToggle.getAttribute('aria-expanded') === 'true' ? 'menuClose' : 'menuOpen'
      ));
    }

    const quickstartButton = $('[data-copy-block="quickstart"]');
    if (quickstartButton) {
      quickstartButton.dataset.originalLabel = ui('copyQuickstart');
      if (quickstartButton.dataset.copied !== 'true') {
        quickstartButton.setAttribute('aria-label', ui('copyQuickstart'));
      }
    }

    try { localStorage.setItem(LANG_KEY, lang); } catch (err) { /* ignore */ }
  }

  setLanguage(lang);

  const languageToggle = $('#language-toggle');
  if (languageToggle) {
    languageToggle.addEventListener('click', () => {
      setLanguage(lang === 'en' ? 'es' : 'en');
    });
  }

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
    quickstartButton.dataset.originalLabel = ui('copyQuickstart');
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
      themeToggle.setAttribute('aria-label', ui(isDark ? 'themeLight' : 'themeDark'));
    });

    themeToggle.setAttribute(
      'aria-label',
      ui(document.documentElement.classList.contains('dark') ? 'themeLight' : 'themeDark')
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
    menuToggle.setAttribute('aria-label', ui('menuOpen'));
    setMenuIcon(false);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.toggle('hidden');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', ui(isOpen ? 'menuClose' : 'menuOpen'));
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
