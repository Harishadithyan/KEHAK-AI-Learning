import firebase_admin
from firebase_admin import credentials, firestore

# Initialize Firebase
cred = credentials.Certificate("firebase-key.json")
firebase_admin.initialize_app(cred)
db = firestore.client()

# List of multiple courses with quizzes
courses = [
    {
        "name": "Python Programming Basics",
        "description": "Learn Python from scratch including variables, loops, functions, and basic programming concepts.",
        "quizzes": [
            {"question": "What is the output of print(2 + 3 * 4)?", "options": ["20", "14", "24", "9"], "answer": "14"},
            {"question": "Which keyword is used to define a function in Python?", "options": ["func", "def", "function", "lambda"], "answer": "def"},
            {"question": "Which of these is a mutable data type?", "options": ["tuple", "string", "list", "int"], "answer": "list"}
        ]
    },
    {
        "name": "Data Structures in Python",
        "description": "Learn arrays, lists, stacks, queues, trees, and basic algorithms.",
        "quizzes": [
            {"question": "Which data structure uses FIFO order?", "options": ["Stack", "Queue", "Array", "Linked List"], "answer": "Queue"},
            {"question": "Which data structure uses LIFO order?", "options": ["Stack", "Queue", "Array", "Linked List"], "answer": "Stack"}
        ]
    },
    {
        "name": "Machine Learning Basics",
        "description": "Introduction to machine learning, supervised/unsupervised learning, and evaluation metrics.",
        "quizzes": [
            {"question": "Which of these is a supervised learning algorithm?", "options": ["Linear Regression", "K-Means", "PCA", "DBSCAN"], "answer": "Linear Regression"},
            {"question": "What is overfitting?", "options": ["Model performs poorly on training data", "Model performs well on test data", "Model performs well on training but poorly on new data", "None of these"], "answer": "Model performs well on training but poorly on new data"}
        ]
    },
    {
        "name": "Web Development with Python",
        "description": "Learn Flask/Django, HTTP, REST APIs, templates, and basic front-end integration.",
        "quizzes": [
            {"question": "Which Python framework is lightweight and easy for small apps?", "options": ["Flask", "Django", "FastAPI", "Pyramid"], "answer": "Flask"},
            {"question": "Which file contains HTML templates in Flask?", "options": ["templates folder", "static folder", "views.py", "routes.py"], "answer": "templates folder"}
        ]
    },
    {
        "name": "Database Basics",
        "description": "Learn SQL, NoSQL, data modeling, and CRUD operations.",
        "quizzes": [
            {"question": "Which SQL command is used to retrieve data?", "options": ["INSERT", "UPDATE", "SELECT", "DELETE"], "answer": "SELECT"},
            {"question": "Which database is NoSQL?", "options": ["MySQL", "PostgreSQL", "MongoDB", "SQLite"], "answer": "MongoDB"}
        ]
    }
]

# Loop through courses and add them along with quizzes
for course in courses:
    course_data = {
        "name": course["name"],
        "description": course["description"],
        "created_at": firestore.SERVER_TIMESTAMP
    }

    course_ref = db.collection("courses").add(course_data)
    course_id = course_ref[1].id
    print(f"Course '{course['name']}' added successfully!")

    for q in course["quizzes"]:
        db.collection("courses").document(course_id).collection("quizzes").add(q)
    print(f"{len(course['quizzes'])} quiz questions added for '{course['name']}' successfully!")