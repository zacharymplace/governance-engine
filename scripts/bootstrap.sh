#!/usr/bin/env bash
set -euo pipefail

npm install || true
bash scripts/healthcheck.sh
