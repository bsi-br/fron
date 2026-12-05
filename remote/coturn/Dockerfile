FROM coturn/coturn:4.17.2-r0
COPY remote/coturn/turnserver.conf /etc/coturn/bsibot.conf
COPY remote/coturn/entrypoint.sh /usr/local/bin/bsibot-coturn
ENTRYPOINT ["/usr/local/bin/bsibot-coturn"]
