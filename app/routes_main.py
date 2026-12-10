# app/routes_main.py

import os


def register_routes(app):
    # --- Supabase / curso config ---
    app.config["SUPABASE_URL"]          = os.getenv("SUPABASE_URL", "")
    app.config["SUPABASE_ANON_KEY"]     = os.getenv("SUPABASE_ANON_KEY", "")
    app.config["SUPABASE_SERVICE_ROLE_KEY"] = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
    app.config["ADMIN_EMAIL"]           = os.getenv("ADMIN_EMAIL", "")

    # --- Registrar blueprints ---
    from .routes.main import main_bp
    from .routes.openai_routes import openai_bp
    from .routes.playlists_routes import playlists_bp
    from .routes.dashboard_routes import dashboard_bp
    from .routes.blogpost_routes import blogpost_bp
    from .routes.articles_routes import articles_bp
    # SOS Queue y su login (auth_routes) están deshabilitados: requieren Redis.
    # from .routes.sosqueue_routes import sos_bp
    # from .routes.auth_routes import auth_bp
    from .routes.curso_routes import curso_bp
    from .routes.brisa_sites_routes import brisa_sites_bp
    from .routes.meper_routes import meper_bp
    from .routes.peli_routes import peli_bp
    from .routes.comida_routes import comida_bp
    from .routes.custodia_routes import custodia_bp
    from .routes.tenis_routes import tenis_bp
    from .routes.trabajo_a_routes import trabajo_a_bp
    from .routes.closet_routes import closet_bp
    from .routes.mario_routes import mario_bp

    app.register_blueprint(main_bp)
    app.register_blueprint(openai_bp)
    app.register_blueprint(playlists_bp)
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(blogpost_bp)
    app.register_blueprint(articles_bp)
    # app.register_blueprint(sos_bp)
    # app.register_blueprint(auth_bp)
    app.register_blueprint(curso_bp)
    app.register_blueprint(brisa_sites_bp)
    app.register_blueprint(meper_bp)
    app.register_blueprint(peli_bp)
    app.register_blueprint(comida_bp)
    app.register_blueprint(custodia_bp)
    app.register_blueprint(tenis_bp)
    app.register_blueprint(trabajo_a_bp)
    app.register_blueprint(closet_bp)
    app.register_blueprint(mario_bp)
