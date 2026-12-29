#!/usr/bin/env just --justfile

set quiet
set ignore-comments
set lazy

export MINIJINJA_CONFIG_FILE := justfile_directory() / ".minijinja.toml"

_default:
    just --list

# Sync Recipes
mod sync '.just/sync.just'

# Infisical Recipes
mod infisical '.just/infisical.just'

# Kube Recipes
mod kube '.just/kube.just'

# Rook Recipes
mod rook '.just/rook.just'

# Talos Recipes
mod talos '.just/talos.just'

# Bootstrap Cluster
mod dextek 'clusters/dextek/Justfile'

[private]
log lvl msg:
    gum log -t rfc3339 -s -l "{{ lvl }}" "{{ msg }}"
