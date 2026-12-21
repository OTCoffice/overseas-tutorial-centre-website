#!/usr/bin/env python3
"""Regenerate the blank OTC confidentiality undertaking from its editable HTML template."""
from pathlib import Path
from weasyprint import HTML
root = Path(__file__).resolve().parents[1]
HTML(filename=str(root / 'content/confidentiality-undertaking.html')).write_pdf(str(root / 'downloads/otc-confidentiality-undertaking.pdf'))
