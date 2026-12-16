module.exports = {
  apps: [
    {
      name: "intro-indoxnito",
      cwd: __dirname,
      script: "node_modules/.bin/next",
      args: "start -p 3003 -H 127.0.0.1",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
