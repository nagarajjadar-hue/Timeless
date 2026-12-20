from flask import Flask, render_template, jsonify, url_for
from pathlib import Path
import random

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent

PUZZLE_FOLDER = BASE_DIR / "static" / "images" / "puzzle"
DEEPIKA_FOLDER = BASE_DIR / "static" / "images" / "deepika"
GANG_FOLDER = BASE_DIR / "static" / "images" / "gang"

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


# ==========================================
# PHOTO HELPER
# ==========================================

def get_photos(folder):
    folder.mkdir(parents=True, exist_ok=True)

    photos = [
        file.name
        for file in folder.iterdir()
        if file.is_file() and file.suffix.lower() in ALLOWED_EXTENSIONS
    ]

    photos.sort()
    return photos


# ==========================================
# MAIN WEBSITE ROUTES
# ==========================================

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/puzzle")
def puzzle():
    return render_template("puzzle.html")


@app.route("/surprise")
def surprise():
    return render_template("surprise.html")


@app.route("/friendship")
def friendship():
    return render_template("friendship.html")


@app.route("/world")
def world():
    return render_template("world.html")


# ==========================================
# DEEPIKA EXPERIENCE ROUTES
# ==========================================

@app.route("/deepika")
def deepika():
    return render_template("deepika.html")


@app.route("/deepika/gallery")
def deepika_gallery():
    return render_template("deepika_gallery.html")


@app.route("/deepika/cinematic")
def deepika_cinematic():
    return render_template("deepika_cinematic.html")


@app.route("/deepika/cube")
def deepika_cube():
    return render_template("deepika_cube.html")


@app.route("/deepika/floating")
def deepika_floating():
    return render_template("deepika_floating.html")


@app.route("/deepika/wall")
def deepika_wall():
    return render_template("deepika_wall.html")


@app.route("/deepika/moments")
def deepika_moments():
    return render_template("deepika_moments.html")


@app.route("/deepika/puzzle")
def deepika_puzzle():
    return render_template("deepika_puzzle.html")


# ==========================================
# GANG MEMORIES ROUTES
# ==========================================

@app.route("/gang")
def gang():
    return render_template("gang.html")


@app.route("/gang/gallery")
def gang_gallery():
    return render_template("gang_gallery.html")


@app.route("/gang/cube")
def gang_cube():
    return render_template("gang_cube.html")


@app.route("/gang/funny")
def gang_funny():
    return render_template("gang_funny.html")


@app.route("/gang/timeline")
def gang_timeline():
    return render_template("gang_timeline.html")


@app.route("/gang/wall")
def gang_wall():
    return render_template("gang_wall.html")


@app.route("/gang/puzzle")
def gang_puzzle():
    return render_template("gang_puzzle.html")


# ==========================================
# FUN AND GAMES ROUTES
# ==========================================

@app.route("/games")
def games():
    return render_template("games.html")


@app.route("/games/memory")
def game_memory():
    return render_template("game_memory.html")


@app.route("/games/quiz")
def game_quiz():
    return render_template("game_quiz.html")


@app.route("/games/guess")
def game_guess():
    return render_template("game_guess.html")


@app.route("/games/puzzle")
def game_puzzle():
    return render_template("game_puzzle.html")


@app.route("/games/wheel")
def game_wheel():
    return render_template("game_wheel.html")


@app.route("/games/hidden")
def game_hidden():
    return render_template("game_hidden.html")


@app.route("/games/scratch")
def game_scratch():
    return render_template("game_scratch.html")


# ==========================================
# CINEMATIC EXPERIENCES ROUTES
# ==========================================

@app.route("/cinematic")
def cinematic():
    return render_template("cinematic.html")


@app.route("/cinematic/reveal")
def cinematic_reveal():
    return render_template("cinematic_reveal.html")


@app.route("/cinematic/3d")
def cinematic_3d():
    return render_template("cinematic_3d.html")


@app.route("/cinematic/film")
def cinematic_film():
    return render_template("cinematic_film.html")


@app.route("/cinematic/spotlight")
def cinematic_spotlight():
    return render_template("cinematic_spotlight.html")


@app.route("/cinematic/timeline")
def cinematic_timeline():
    return render_template("cinematic_timeline.html")


# ==========================================
# SPECIAL CORNER ROUTES
# ==========================================

@app.route("/special")
def special():
    return render_template("special.html")


@app.route("/special/note")
def special_note():
    return render_template("special_note.html")


@app.route("/special/qualities")
def special_qualities():
    return render_template("special_qualities.html")


@app.route("/special/appreciation")
def special_appreciation():
    return render_template("special_appreciation.html")


@app.route("/special/wishes")
def special_wishes():
    return render_template("special_wishes.html")


@app.route("/special/happiness")
def special_happiness():
    return render_template("special_happiness.html")


@app.route("/special/hidden")
def special_hidden():
    return render_template("special_hidden.html")


@app.route("/special/boxes")
def special_boxes():
    return render_template("special_boxes.html")


# ==========================================
# SECRET WORLD ROUTES
# ==========================================

@app.route("/secret")
def secret():
    return render_template("secret.html")


@app.route("/secret/roast")
def secret_roast():
    return render_template("secret_roast.html")


@app.route("/secret/jokes")
def secret_jokes():
    return render_template("secret_jokes.html")


@app.route("/secret/vs")
def secret_vs():
    return render_template("secret_vs.html")


@app.route("/secret/challenges")
def secret_challenges():
    return render_template("secret_challenges.html")


@app.route("/secret/awards")
def secret_awards():
    return render_template("secret_awards.html")


@app.route("/secret/mystery")
def secret_mystery():
    return render_template("secret_mystery.html")


@app.route("/secret/drama")
def secret_drama():
    return render_template("secret_drama.html")


@app.route("/secret/ultimate")
def secret_ultimate():
    return render_template("secret_ultimate.html")


@app.route("/secret/fear")
def secret_fear():
    return render_template("secret_fear.html")


# ==========================================
# PHOTO API ROUTES
# ==========================================

@app.route("/api/puzzle-photos")
def puzzle_photos():
    photos = get_photos(PUZZLE_FOLDER)

    photo_urls = [
        url_for("static", filename=f"images/puzzle/{photo}")
        for photo in photos
    ]

    return jsonify(photo_urls)


@app.route("/api/deepika-photos")
def deepika_photos():
    photos = get_photos(DEEPIKA_FOLDER)

    photo_urls = [
        url_for("static", filename=f"images/deepika/{photo}")
        for photo in photos
    ]

    return jsonify(photo_urls)


@app.route("/api/gang-photos")
def gang_photos():
    photos = get_photos(GANG_FOLDER)

    photo_urls = [
        url_for("static", filename=f"images/gang/{photo}")
        for photo in photos
    ]

    return jsonify(photo_urls)


# ==========================================
# START FLASK APPLICATION
# ==========================================

if __name__ == "__main__":
    app.run(debug=True)