module.exports = {
  apps: [
    {
      name: "frontend",
      script: "serve",
      args: "-s build -l 3000",
      interpreter: "none",
      exec_mode: "fork",
    },
  ],
};
