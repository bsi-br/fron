# syntax=docker/dockerfile:1
ARG BASE=pinned-base

FROM ubuntu:24.04@sha256:562111b88caa79c71391c0c4d3c2114a7d5c35915c20561fd893cb1e07929e6b AS pinned-base

FROM ${BASE} AS release
COPY BsiBot.AppImage /tmp/BsiBot.AppImage
WORKDIR /tmp
RUN chmod 0700 BsiBot.AppImage \
  && ./BsiBot.AppImage --appimage-extract >/dev/null \
  && chmod -R u+rwX,go=rX squashfs-root \
  && test -x squashfs-root/resources/hosting/bsibot-container

FROM ${BASE}
ARG DEBIAN_FRONTEND=noninteractive
COPY --from=release /tmp/squashfs-root/resources/hosting/packages.txt /tmp/squashfs-root/resources/hosting/optional-packages.txt /tmp/
RUN apt-get update \
  && apt-get upgrade --yes \
  && sed -e '/^#/d' -e '/^$/d' -e '/^apparmor$/d' /tmp/packages.txt /tmp/optional-packages.txt \
    | xargs apt-get install --yes --no-install-recommends \
      fonts-noto-cjk git less openssh-client procps ripgrep tini unzip xz-utils \
  && rm -rf /var/lib/apt/lists/* /tmp/packages.txt /tmp/optional-packages.txt
RUN userdel --remove ubuntu \
  && useradd --uid 1000 --user-group --home-dir /data --create-home --shell /bin/bash bsibot \
  && install -d -o bsibot -g bsibot -m 0700 /run/bsibot
RUN install -d -m 0755 /var/lib/bsibot-update/requests /var/lib/bsibot-update/status
COPY --from=release /tmp/squashfs-root /opt/BsiBot/app
RUN install -d -m 0755 /opt/BsiBot/hosted \
  && printf 'container\n' >/opt/BsiBot/hosted/mode \
  && ln -s /opt/BsiBot/app/resources/hosting/bsibot /usr/local/bin/bsibot

ARG VERSION=unknown
ARG REVISION=unknown
LABEL org.opencontainers.image.title=BsiBot \
  org.opencontainers.image.source=https://github.com/bsi-br/bsiBot \
  org.opencontainers.image.licenses=PolyForm-Noncommercial-1.0.0 \
  org.opencontainers.image.version=${VERSION} \
  org.opencontainers.image.revision=${REVISION}
ENV LANG=C.UTF-8 XDG_RUNTIME_DIR=/run/bsibot
ENV PATH=${PATH}:/data/.local/bin
USER bsibot
WORKDIR /data
VOLUME /data
STOPSIGNAL SIGTERM
ENTRYPOINT ["/usr/bin/tini", "--", "/opt/BsiBot/app/resources/hosting/bsibot-container"]
