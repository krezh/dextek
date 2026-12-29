set shell := ['bash', '-Eeu', '-o', 'pipefail', '-c']

set lazy

_default:
    @just --list infisical

# Count folders per environment in Infisical
[no-cd]
folders:
    #!/usr/bin/env bash
    set -euo pipefail
    pid=$(jq -r .workspaceId "{{ justfile_directory() }}/.infisical.json")
    tok=$(infisical login --method=universal-auth \
      --client-id="$INFISICAL_UNIVERSAL_AUTH_CLIENT_ID" \
      --client-secret="$INFISICAL_UNIVERSAL_AUTH_CLIENT_SECRET" \
      --domain=https://eu.infisical.com --silent --plain)
    for env in $(infisical secrets-manager environments get --projectId="$pid" -o json --silent | jq -r '.environments[].slug'); do
      count=$(curl -sS -H "Authorization: Bearer $tok" \
        "https://eu.infisical.com/api/v1/folders?workspaceId=$pid&environment=$env&recursive=true" \
        | jq '.folders | length')
      printf "%-10s %s\n" "$env" "$count"
    done
