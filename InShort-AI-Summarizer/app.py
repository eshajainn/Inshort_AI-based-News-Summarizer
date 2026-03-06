from flask import Flask, render_template, request, jsonify
from transformers import pipeline

app = Flask(__name__)

summarizer = pipeline("summarization")

# store history
history = []

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/summarize", methods=["POST"])
def summarize():

    data = request.get_json()
    text = data["text"]

    if len(text.split()) > 500:
        text = " ".join(text.split()[:500])

    result = summarizer(text, max_length=120, min_length=30, do_sample=False)

    summary = result[0]["summary_text"]

    history.append({
        "text": text,
        "summary": summary
    })

    return jsonify({"summary": summary})

@app.route("/history")
def get_history():
    return jsonify(history)

@app.route("/clear_history", methods=["POST"])
def clear_history():
    history.clear()
    return jsonify({"message": "History cleared"})


if __name__ == "__main__":
    app.run(debug=True)