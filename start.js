module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: `
echo "Starting Persona AI Face Swap..."

cd Persona-AI-Face-Swap

source venv/bin/activate

python run.py --execution-provider coreml
`
      }
    }
  ]
}
