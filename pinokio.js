module.exports = {
  version: "1.0",

  title: "Persona AI Face Swap",

  description:
    "Real-time AI face swap for macOS, Windows, and Linux with CoreML, CUDA, and DirectML acceleration.",

  icon: "icon.png",

  menu: async (kernel) => {
    return [
      {
        text: "Install",
        href: "install.sh"
      },
      {
        text: "Start",
        href: "start.sh"
      },
      {
        text: "GitHub",
        href: "https://github.com/UtkarshChakrwarti/Persona-AI-Face-Swap"
      }
    ]
  }
}
