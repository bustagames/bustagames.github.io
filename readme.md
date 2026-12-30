# Welcome to Busta Games

Busta Games Home Page

# Setup

This site is built with Jekyll using the latest compatible GitHub Pages dependency set.

Use Ruby `3.3.4` locally. The repository includes `.ruby-version` so version managers such as `rbenv`, `asdf`, or `mise` can pick it up automatically. The GitHub Pages gem is intentionally unpinned so Bundler resolves the latest compatible version.

On macOS, avoid the system Ruby. Install a user-managed Ruby and Bundler, then install the gems:

```sh
bundle install
```

# Commands

## Serve locally
```sh
bundle exec jekyll serve
```

## Update Ruby dependencies
```sh
bundle update
```

## Just Build, not serve
```sh
bundle exec jekyll build
```

## Serve with drafts
Enable draft posts in order to preview them
```sh
bundle exec jekyll serve --drafts
```

## Python image conversion helper

If you want to convert images to `.webp`, use the Python helper:

```sh
python image-converter.py path/to/image.png
```

## Check Gem versions
https://pages.github.com/versions/

## Add a game

1. Add a Markdown entry to `_games/<slug>.md` using an existing game as a guide. Add the release date, game description, and whichever store links apply. This is also the source for the platform shortcut at `/<slug>`.
2. Put `banner.webp` and `app-icon.webp` in `assets/games/<slug>/`. List any gameplay screenshots in the game entry.
3. Copy one of the small pages in `games/<slug>/index.html`. Set its `game_slug` and `permalink` to the new game's slug and details page URL. The gallery lists releases by date.
4. To feature the game on the homepage, add its slug to `_data/featured_games.yml`. The carousel shows the first six entries in that order.
