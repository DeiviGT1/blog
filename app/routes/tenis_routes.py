import os

from flask import Blueprint, send_from_directory, redirect

tenis_bp = Blueprint('tenis', __name__)

TENIS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'tenis')


@tenis_bp.route('/tenis')
def tenis_redirect():
    return redirect('/tenis/', code=301)


@tenis_bp.route('/tenis/')
def tenis_index():
    return send_from_directory(TENIS_DIR, 'index.html')


@tenis_bp.route('/tenis/<path:filename>')
def tenis_file(filename):
    return send_from_directory(TENIS_DIR, filename)
