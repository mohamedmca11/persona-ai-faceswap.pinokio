#!/bin/bash

set -e

cd Persona-AI-Face-Swap

source venv/bin/activate

python run.py --execution-provider coreml
