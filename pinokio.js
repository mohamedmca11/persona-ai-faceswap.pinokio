module.exports = {
  version: "1.0",

  title: "Persona AI Face Swap",

  description:
    "Real-time AI face swap with CoreML acceleration for macOS.",

  icon: "icon.png",

  menu: async () => {
    return [
      {
        text: "Install",
        type: "run",
        params: {
          path: "install.js"
        }
      },
      {
        text: "Start",
        type: "run",
        params: {
          path: "start.js"
        }
      }
    ]
  }
}
