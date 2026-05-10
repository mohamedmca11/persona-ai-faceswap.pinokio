#!/bin/bash

set -e

echo "Installing Persona AI Face Swap..."

# Homebrew
if ! command -v brew &> /dev/null
then
    echo "Installing Homebrew..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi

# Dependencies
brew install python@3.11 ffmpeg git

# Xcode tools
xcode-select --install || true

# Clone repo
if [ ! -d "Persona-AI-Face-Swap" ]; then
  git clone https://github.com/UtkarshChakrwarti/Persona-AI-Face-Swap.git
fi

cd Persona-AI-Face-Swap

# Virtual environment
python3.11 -m venv venv

source venv/bin/activate

# Python packages
pip install --upgrade pip setuptools wheel

pip install -r requirements.txt

# Apple Silicon acceleration
pip install onnxruntime-silicon

# Models
mkdir -p models

# Example auto-download
# Replace URLs with actual ones
# curl -L URL -o models/inswapper_128.onnx

echo "Install complete."