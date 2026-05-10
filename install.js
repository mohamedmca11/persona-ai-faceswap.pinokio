module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: `
echo "Installing Persona AI Face Swap..."

brew install python@3.11 ffmpeg git

if [ ! -d "Persona-AI-Face-Swap" ]; then
  git clone https://github.com/UtkarshChakrwarti/Persona-AI-Face-Swap.git
fi

cd Persona-AI-Face-Swap

python3.11 -m venv venv

source venv/bin/activate

pip install --upgrade pip setuptools wheel

pip install -r requirements.txt

pip install onnxruntime-silicon

mkdir -p models

echo "Install complete"
`
      }
    }
  ]
}
