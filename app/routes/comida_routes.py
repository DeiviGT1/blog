import os

from flask import Blueprint, send_from_directory, redirect

comida_bp = Blueprint('comida', __name__)

COMIDA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'comida')


@comida_bp.route('/comida')
def comida_redirect():
    return redirect('/comida/', code=301)


@comida_bp.route('/comida/')
def comida_index():
    return send_from_directory(COMIDA_DIR, 'index.html')
