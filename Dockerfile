FROM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33

LABEL org.opencontainers.image.title="bmssp-js" \
      org.opencontainers.image.description="Pre-configured playground for the bmssp package — runs the bundled examples." \
      org.opencontainers.image.source="https://github.com/Sirivasv/bmssp-js" \
      org.opencontainers.image.licenses="MPL-2.0"

WORKDIR /bmssp-js

# Install the published package. `--omit=dev` keeps the image lean; there is
# no application package.json here — bmssp is the only dependency.
RUN npm install --omit=dev bmssp@latest

# Bundle the example gallery (imports from the installed `bmssp` package).
COPY examples/ ./examples/

# Default: run every example in order. Override with e.g.
#   docker run --rm sirivasv/bmssp-js node examples/01-basic.mjs
CMD ["node", "examples/run-all.mjs"]
