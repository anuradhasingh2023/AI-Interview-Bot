import os
import mysql.connector
from flask import Flask, jsonify, request
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# ======================================
# MYSQL CONNECTION
# ======================================

db = mysql.connector.connect(
    host=os.getenv("DB_HOST"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    auth_plugin="mysql_native_password",
    database=os.getenv("DB_NAME")
)

cursor = db.cursor(buffered=True)

# ======================================
# GROQ API
# ======================================

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

# ======================================
# COMPANY QUESTIONS API
# ======================================

@app.route("/company/<path:company_name>")
def get_company_questions(company_name):

    try:

        prompt = f"""
Give interview preparation content for {company_name} company.
"""

        chat_completion = client.chat.completions.create(

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            model="llama-3.3-70b-versatile"

        )

        answer = chat_completion.choices[0].message.content

        print(answer)

        # STATIC DATA

        data = {

            "topics": [
                "Arrays",
                "Strings",
                "Graphs",
                "Dynamic Programming",
                "System Design"
            ],

            "dsa": [

                {
                    "title": "Two Sum",
                    "difficulty": "Easy",
                    "link": "https://leetcode.com/problems/two-sum/"
                },

                {
                    "title": "Reverse Linked List",
                    "difficulty": "Easy",
                    "link": "https://leetcode.com/problems/reverse-linked-list/"
                },

                {
                    "title": "Merge Intervals",
                    "difficulty": "Medium",
                    "link": "https://leetcode.com/problems/merge-intervals/"
                },

                {
                    "title": "Word Ladder",
                    "difficulty": "Hard",
                    "link": "https://leetcode.com/problems/word-ladder/"
                },

                {
                    "title": "Valid Parentheses",
                    "difficulty": "Easy",
                    "link": "https://leetcode.com/problems/valid-parentheses/"
                }

            ],

            "hr": [

                "Tell me about yourself",

                "Why should we hire you?",

                "What are your strengths?",

                "Describe a challenge you faced",

                "Where do you see yourself in 5 years?"

            ],

            "technical": [

                "Explain OOPS concepts",

                "Difference between stack and queue",

                "What is DBMS?",

                "Explain API",

                "Explain Operating System"

            ]

        }

        return jsonify(data)

    except Exception as e:

        return jsonify({
            "error": str(e)
        })

# ======================================
# AI ASSISTANT API
# ======================================

@app.route("/askai/<path:question>")
def ask_ai(question):

    try:

        chat_completion = client.chat.completions.create(

            messages=[
                {
                    "role": "user",
                    "content": question
                }
            ],

            model="llama-3.3-70b-versatile"

        )

        answer = chat_completion.choices[0].message.content

        return jsonify({
            "answer": answer
        })

    except Exception as e:

        return jsonify({
            "answer": str(e)
        })

# ======================================
# SIGNUP API
# ======================================

@app.route("/signup", methods=["POST"])
def signup():

    try:

        data = request.json

        name = data["name"]
        email = data["email"]
        password = data["password"]

        query = """
        INSERT INTO users(name,email,password)
        VALUES(%s,%s,%s)
        """

        values = (name, email, password)

        cursor.execute(query, values)

        db.commit()

        return jsonify({
            "success": True,
            "message": "Signup successful"
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        })

# ======================================
# LOGIN API
# ======================================

@app.route("/login", methods=["POST"])
def login():

    try:

        data = request.json

        email = data["email"]
        password = data["password"]

        query = """
        SELECT * FROM users
        WHERE email=%s AND password=%s
        """

        values = (email, password)

        cursor.execute(query, values)

        user = cursor.fetchone()

        if user:

            return jsonify({
                "success": True,
                "message": "Login successful"
            })

        else:

            return jsonify({
                "success": False,
                "message": "Invalid credentials"
            })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        })

# ======================================
# RUN SERVER
# ======================================

if __name__ == "__main__":
    app.run(debug=True)