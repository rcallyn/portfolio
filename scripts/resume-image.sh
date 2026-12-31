#!/bin/sh
# Redraws the picture on the resume page. Run after replacing the PDF. Needs poppler (pdftoppm).
cd "$(dirname "$0")/.." || exit 1
pdftoppm -r 220 -png -singlefile public/Russell-Allyn-Resume.pdf public/images/resume
