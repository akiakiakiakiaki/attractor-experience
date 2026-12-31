# Sourced by the Git hooks. GUI clients such as SourceTree do not load the
# shell profile, so select the Node.js version from .nvmrc here.
nvm_dir=${NVM_DIR:-$HOME/.nvm}

if [ -s "$nvm_dir/nvm.sh" ]; then
  # nvm.sh is not safe under `set -eu`.
  set +eu
  . "$nvm_dir/nvm.sh" --no-use
  nvm use >/dev/null
  set -eu
fi

required_major=$(cat .nvmrc)
current_major=$(node -p 'process.versions.node.split(".")[0]')

if [ "$current_major" -lt "$required_major" ]; then
  printf 'Node.js %s or newer is required, found %s. Run: nvm install %s\n' \
    "$required_major" "$(node -v)" "$required_major" >&2
  exit 1
fi
