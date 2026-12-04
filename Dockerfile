FROM oven/bun:1
WORKDIR /app
COPY . .
RUN bun i
EXPOSE 3000
CMD ["bun", "."]
