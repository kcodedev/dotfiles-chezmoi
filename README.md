# Dotfiles

Personal Omarchy dotfiles managed with chezmoi. Apps, drivers, and MacBook
support come from Omarchy itself; personal repos are cloned on demand.

## New machine

Requires Git SSH access.

```bash
git clone git@github.com:kcodedev/dotfiles-chezmoi.git ~/Repos/dotfiles-chezmoi
mkdir -p ~/.config/chezmoi
printf 'sourceDir = "%s/Repos/dotfiles-chezmoi"\n' "$HOME" > ~/.config/chezmoi/chezmoi.toml
chezmoi apply
```

`chezmoi apply` also installs third-party Omarchy plugins once, from
`.chezmoiscripts/run_once_after_install-omarchy-plugins.sh`. Add new plugins
there and put their bar placement in `shell.json`. Update plugins with
`omarchy plugin update --yes`, then rebuild omacast's search helper with
`~/.config/omarchy/plugins/typecraft.omacast/bin/build-search`.
