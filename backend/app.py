from flask import Flask, request, jsonify
from flask_cors import CORS
import models
import scraper

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

models.init_db()

@app.route('/add-task', methods=['POST'])
def add_task():
    data = request.json
    conn = models.get_db_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO tasks (title, duration, completed) VALUES (?, ?, ?)',
                   (data['title'], data['duration'], False))
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return jsonify({"status": "success", "id": new_id})

@app.route('/tasks', methods=['GET'])
def get_tasks():
    conn = models.get_db_connection()
    tasks = conn.execute('SELECT * FROM tasks ORDER BY created_at ASC').fetchall()
    conn.close()
    return jsonify([dict(tx) for tx in tasks])

@app.route('/tasks/<int:task_id>', methods=['DELETE', 'PUT'])
def update_task(task_id):
    conn = models.get_db_connection()
    if request.method == 'DELETE':
        conn.execute('DELETE FROM tasks WHERE id = ?', (task_id,))
    elif request.method == 'PUT':
        data = request.json
        com = data.get('completed', False)
        conn.execute('UPDATE tasks SET completed = ? WHERE id = ?', (com, task_id))
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})


@app.route('/mood', methods=['POST'])
def log_mood():
    data = request.json
    mood = data.get('mood')
    conn = models.get_db_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO moods (mood) VALUES (?)', (mood,))
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})

@app.route('/schedule', methods=['GET'])
def get_schedule():
    mood = request.args.get('mood', 'focused').lower()
    
    if mood == "tired":
        schedule = [
            {"time": "25 min", "activity": "Short Study Session", "type": "study"},
            {"time": "15 min", "activity": "Long Break", "type": "break"}
        ]
    elif mood == "focused":
        schedule = [
            {"time": "50 min", "activity": "Deep Work Session", "type": "study"},
            {"time": "10 min", "activity": "Short Break", "type": "break"}
        ]
    elif mood == "stressed":
        schedule = [
            {"time": "20 min", "activity": "Light Task Review", "type": "study"},
            {"time": "20 min", "activity": "Relaxing Walk", "type": "break"}
        ]
    elif mood == "happy":
        schedule = [
            {"time": "60 min", "activity": "Tackle Hardest Task", "type": "study"},
            {"time": "10 min", "activity": "Reward Break", "type": "break"}
        ]
    elif mood == "calm":
        schedule = [
            {"time": "45 min", "activity": "Steady Study Session", "type": "study"},
            {"time": "15 min", "activity": "Break", "type": "break"}
        ]
    else:
        schedule = [
            {"time": "30 min", "activity": "Standard Study Session", "type": "study"},
            {"time": "10 min", "activity": "Standard Break", "type": "break"}
        ]
        
    return jsonify(schedule)

@app.route('/playlist/<mood>', methods=['GET'])
def get_mood_playlist(mood):
    language = request.args.get('language', 'english').lower()
    playlist = scraper.get_playlist(mood, language)
    return jsonify(playlist)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
