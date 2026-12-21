FROM ghcr.io/duartesantos8/opengym-api:1.4.7
USER root
RUN apk add --no-cache su-exec
COPY bootstrap.mjs /app/
COPY --chmod=755 start.sh /start.sh
ENTRYPOINT ["/start.sh"]
