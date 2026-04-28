from flask import Flask, request, jsonify
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

@app.route('/api/analyze', methods=['POST'])
def analyze_text():
    data = request.get_json()
    if not data or 'text' not in data:
        return jsonify({"error": "Invalid input: text is required"}), 400
    
    text = data['text']
    
    if not text:
        return jsonify({
            "wordCount": 0,
            "sentenceCount": 0,
            "charCount": 0
        })

    # 1. Character Count (including spaces)
    char_count = len(text)

    # 2. Sentence Count
    # Count occurrences of sentence terminators (. ! ?)
    # Multiple terminators in a row (like ...) count as one sentence end.
    sentence_count = len(re.findall(r'[.!?]+', text))

    # 3. Word Count (Ignore words with special characters)
    # A word is a sequence of characters separated by whitespace.
    # We count it only if it is purely alphanumeric (as per user's likely intent).
    raw_words = text.split()
    word_count = 0
    for word in raw_words:
        # Strict alphanumeric check: no punctuation, no symbols.
        if word.isalnum():
            word_count += 1

    return jsonify({
        "wordCount": word_count,
        "sentenceCount": sentence_count,
        "charCount": char_count
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8001, debug=True)
