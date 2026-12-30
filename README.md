<p align="center">
  <img src="vault/Images/logo/sv-logo-h.webp" alt="SierraVault" width="440">
</p>

# 🎮 SierraVault

**The definitive documentation archive for Sierra On-Line's gaming legacy.**

[![Games](https://img.shields.io/badge/Games-486-blue)](vault/Games/)
[![Designers](https://img.shields.io/badge/Designers-57-green)](vault/Designers/)
[![License](https://img.shields.io/badge/License-CC%20BY--NC-lightgrey)](LICENSE)

---

## Overview

SierraVault is a comprehensive Obsidian-based wiki documenting Sierra On-Line's gaming legacy from 1980 to present—flagship adventure series, acquired studios' Sierra-era games, fan remakes, and spiritual successors from Sierra alumni.

**Live Site:** [sierravault.net](https://sierravault.net) — built with [Quartz](https://quartz.jzhao.xyz) and deployed to Cloudflare Workers, auto-published from this repo on every push.

### What's Included

| Category | Count | Description |
|----------|-------|-------------|
| **Core Sierra** | ~275 | King's Quest, Space Quest, LSL, Police Quest, Gabriel Knight, etc. |
| **Dynamix** | 50+ | Flight sims, Incredible Machine, Tribes |
| **Impressions** | 20+ | Caesar, Pharaoh, Zeus city builders |
| **Coktel Vision** | 15+ | Gobliiins, educational titles |
| **Sierra Partners** | 30+ | Outside studios' games Sierra funded or published (Valve, Relic, Monolith, Massive, Irrational, Troika, Game Arts and others), plus later games continuing those lines |
| **Fan Games** | 15+ | VGA remakes, fan sequels |
| **Alumni Successors** | 15+ | Hero-U, SpaceVenture, Gray Matter |

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[Contributing Guide](CONTRIBUTING.md)** | How to contribute, PR checklist |
| **[Style Guide](docs/STYLE_GUIDE.md)** | Content formatting standards |
| **[Inclusion Criteria](docs/INCLUSION_CRITERIA.md)** | What qualifies for inclusion |
| **[Build & Hosting](docs/QUARTZ.md)** | How the site is built, deployed and mirrored |

---

## 📁 Repository Structure

```
sierravault/
├── .github/                  # GitHub templates (issues, PRs)
├── templates/                # Page templates
├── vault/                    # Markdown source (published content)
│   ├── Games/                # 486 game pages across 75 folders
│   │   ├── King's Quest/     # 10 games (1984-2015)
│   │   ├── Space Quest/      # 7 games (1986-1995)
│   │   ├── Quest for Glory/  # 6 games (1989-1998)
│   │   ├── Leisure Suit Larry/ # 13 games (1987-2020)
│   │   ├── Police Quest/     # 5 games (1987-1993)
│   │   ├── Gabriel Knight/   # 4 games (1993-2014)
│   │   ├── Laura Bow/        # 2 games (1989-1992)
│   │   ├── Dynamix/          # Action/sim titles
│   │   ├── Impressions/      # City builders
│   │   ├── Fan Games/        # VGA remakes & fan sequels
│   │   └── ...               # 60+ more folders
│   ├── Designers/            # 57 designer biographies
│   ├── Developers/           # 28 studio profiles
│   ├── Publishers/           # 23 publisher histories
│   ├── Series/               # 24 series overview pages
│   ├── Guides/               # 19 guides (compatibility, buying, engines)
│   ├── Technology/           # Engine documentation (AGI, SCI, GoldSrc)
│   ├── Reference/            # Timelines and indexes
│   ├── Images/               # Logos and assets
│   ├── Welcome.md            # Site homepage
│   ├── Site Index.md         # Complete game index (A-Z)
│   └── News & Updates.md     # Project changelog
├── docs/                     # Documentation
│   ├── INCLUSION_CRITERIA.md # Game selection criteria
│   ├── QUARTZ.md             # Site build, deploy & mirror reference
│   └── STYLE_GUIDE.md        # Content formatting standards
│
│   # --- Quartz site (builds sierravault.net on Cloudflare Workers) ---
├── quartz/                   # Quartz v5 site generator (theme + plugins)
├── src/worker.js             # Edge redirector: old Obsidian URLs → Quartz slugs
├── quartz.config.yaml        # Quartz config (theme, plugins, title)
├── build.sh                  # Build: vault/ → sanitize → quartz build → public/
├── prefix-year.mjs           # Prepend release year to game titles (nav order)
├── sanitize-frontmatter.mjs  # Dedupe/quarantine bad YAML before build
├── wrangler.jsonc            # Cloudflare Workers config
├── package.json              # Quartz dependencies
├── CONTRIBUTING.md           # Contribution guidelines
├── LICENSE                   # CC BY-NC license
└── README.md                 # This file
```

> **Note:** Research data, scoring history, and internal tooling are maintained in a separate private repository.

---

## 🔄 Content Pipeline

Our research and authoring process ensures accuracy and consistency:

```mermaid
flowchart LR
    subgraph Research["1️⃣ Research"]
        A[Web Discovery] --> B[Source Crawling]
        B --> C[Data Enrichment]
    end
    
    subgraph Author["2️⃣ Authoring"]
        C --> D[Content Generation]
        D --> E[Self-Review]
    end
    
    subgraph Quality["3️⃣ Quality"]
        E --> F[Structural Score + Source Check]
        F --> G{Pass 90%?}
        G -->|No| E
        G -->|Yes| H[Human Review]
    end
    
    subgraph Publish["4️⃣ Publish"]
        H --> I[Git Commit]
        I --> J[Cloudflare Workers]
    end
```

### Pipeline Details

| Stage | Process | Tools |
|-------|---------|-------|
| **Discovery** | Find sources for each game | Brave Search, MobyGames API |
| **Crawling** | Extract content from sources | ScraperAPI, custom scrapers |
| **Enrichment** | Cross-reference and verify | A combination of AI models |
| **Generation** | Write comprehensive pages | AI-assisted, using a combination of models |
| **Scoring** | Structural score + source verification | Consistency checker (95% flagship / 90% other) + per-reference source check |
| **Review** | Human editorial approval | Manual verification |
| **Publish** | Deploy to live site | Git push → Cloudflare Workers (Quartz build) |

---

## 📊 Quality Standards

Every game page must meet these criteria:

```mermaid
flowchart TD
    A[New Page] --> B{15+ Citations?}
    B -->|No| C[Add More Sources]
    C --> B
    B -->|Yes| D{No Duplicate URLs?}
    D -->|No| E[Consolidate References]
    E --> D
    D -->|Yes| F{Structural Score ≥90%?}
    F -->|No| G[Fix Structure]
    G --> F
    F -->|Yes| H{Sources Verified?}
    H -->|No| I[Improve Content]
    I --> H
    H -->|Yes| J{Flagship Game?}
    J -->|Yes| K{Score ≥95%?}
    K -->|No| I
    K -->|Yes| L[✅ Ready for Review]
    J -->|No| L
```

### Requirements

- **15+ Citations** - Every claim backed by sources
- **No Duplicate URLs** - Each source used once
- **Structural Score ≥90%** - Follows template format
- **Sources Verified** - Every reference checked to exist and support its claim
- **95%+ for Flagships** - Higher bar for major series

### Page Structure

Every game page follows a consistent format:

1. **Frontmatter** - Title, year, developer, platforms, etc.
2. **Overview** - 2-3 paragraph introduction with key citations
3. **Story Summary** - Plot without major spoilers
4. **Gameplay** - Interface, mechanics, puzzles
5. **Reception** - Contemporary and modern reviews with scores
6. **Development** - Team, budget, technical achievements
7. **Legacy** - Impact, sequels, remakes
8. **Downloads** - Purchase links and preservation resources
9. **See Also** - Series navigation (previous/next) and related pages
10. **References** - 15-40+ numbered citations

---

## 🎯 Flagship Series

| Series | Games | Years | Creator |
|--------|-------|-------|---------|
| [King's Quest](vault/Games/King's%20Quest/) | 10 | 1984-2015 | Roberta Williams |
| [Space Quest](vault/Games/Space%20Quest/) | 7 | 1986-1995 | Two Guys from Andromeda |
| [Leisure Suit Larry](vault/Games/Leisure%20Suit%20Larry/) | 13 | 1987-2020 | Al Lowe |
| [Quest for Glory](vault/Games/Quest%20for%20Glory/) | 6 | 1989-1998 | Lori & Corey Cole |
| [Police Quest](vault/Games/Police%20Quest/) | 5 | 1987-1993 | Jim Walls |
| [Gabriel Knight](vault/Games/Gabriel%20Knight/) | 4 | 1993-2014 | Jane Jensen |
| [Laura Bow](vault/Games/Laura%20Bow/) | 2 | 1989-1992 | Roberta Williams |

---

## 🛠️ Local Development

### Prerequisites

> Obsidian is not needed to view or edit the site. The published site is built with Quartz (sierravault.net); the source is Markdown in `vault/`.

- Node.js 22+ (for building the Quartz site, below)
- Git

### Setup

```bash
# Clone the repository
git clone https://github.com/d4rkwyng/sierravault.git
cd sierravault

# Content lives in vault/ as plain Markdown; edit with any editor
```

### Build the Site (Quartz)

The live site is [Quartz](https://quartz.jzhao.xyz) deployed to Cloudflare Workers.

```bash
npm ci
./build.sh                 # vault/ → content/ → sanitize → quartz build → ./public
```

`build.sh` copies `vault/` into `content/`, sanitizes frontmatter, prepends
release years to game titles, and builds. Cloudflare Workers runs the same on
every push; `src/worker.js` 301-redirects old Obsidian-format links to the new
slugs. Standard Quartz v5 (community fork).

### Quality Checks

Every page is required to pass structural scoring, source verification of
every reference, and wiki-link validation before it's merged (see
[Contributing Guide](CONTRIBUTING.md) for the standards). That scoring and
validation tooling is internal/maintainer-only and isn't part of this
repository, so it isn't runnable by cloning here — contributors should
self-review against the standards instead.

---

## 📈 Statistics

| Metric | Count |
|--------|-------|
| Total Games | 486 |
| Designer Bios | 57 |
| Developer Profiles | 28 |
| Publisher Histories | 23 |
| Series Overviews | 24 |
| Guides | 19 |

---

## 🤝 Contributing

We welcome contributions! See **[CONTRIBUTING.md](CONTRIBUTING.md)** for detailed guidelines.

**Quick checklist:**
- ✅ Every claim needs a citation (15+ per page)
- ✅ Follow the [Style Guide](docs/STYLE_GUIDE.md)
- ✅ Run quality checks before submitting
- ✅ Update `last_updated` in frontmatter

---

## 📬 Links

| Resource | URL |
|----------|-----|
| **Live Site** | [sierravault.net](https://sierravault.net) |
| **Quartz Mirror** | [mirror.sierravault.net](https://mirror.sierravault.net) (secondary, self-hosted) |
| **GitHub Issues** | [Report bugs / Request features](https://github.com/d4rkwyng/sierravault/issues) |

Want to host your own mirror? See the **[Quartz Hosting Guide](docs/QUARTZ.md)**.

---

## 📜 License

Content is provided for educational and archival purposes. All trademarks belong to their respective owners (Sierra On-Line, Vivendi, Activision, Microsoft, etc.).

This is an unofficial fan archive with no affiliation to rights holders.

SierraVault is built with a combination of AI models, under d4rkwyng's direction, with quality checks and review before publishing.

---

*Built with 🎮 by Sierra fans, for Sierra fans.*
