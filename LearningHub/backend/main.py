from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
import datetime
import os

app = Flask(__name__)
CORS(app)

# Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///learning_hub.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'super-secret-key-learning-hub'  # Change in production
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = datetime.timedelta(days=1)

db = SQLAlchemy(app)
jwt = JWTManager(app)

# User Model
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    role = db.Column(db.String(20), default='user')  # 'user' or 'admin'
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)

# Create Database
with app.app_context():
    db.create_all()

# --- Auth Routes ---

@app.route('/api/auth/signup', methods=['POST'])
def signup():
    data = request.get_json()
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({"message": "Email already exists"}), 400
    
    hashed_password = generate_password_hash(data['password'], method='sha256')
    new_user = User(
        name=data['name'],
        email=data['email'],
        password=hashed_password
    )
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({"message": "Account created successfully", "status": "success"}), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()
    
    if not user or not check_password_hash(user.password, data['password']):
        return jsonify({"message": "Invalid credentials"}), 401
    
    access_token = create_access_token(identity={'id': user.id, 'role': user.role, 'name': user.name})
    return jsonify({
        "message": "Login successful",
        "access_token": access_token,
        "user": {"name": user.name, "email": user.email, "role": user.role}
    }), 200

# --- Course Routes (Mock for now, can be expanded with more Models) ---

@app.route('/api/courses', methods=['GET'])
def get_courses():
    # In a real app, you'd fetch from DB. For now, returning structured mock data.
    courses = [
        {"id": "bba", "title": "BBA", "category": "Graduation", "duration": "3 Years"},
        {"id": "bca", "title": "BCA", "category": "Graduation", "duration": "3 Years"},
        {"id": "mba", "title": "MBA", "category": "Post Graduation", "duration": "2 Years"},
        {"id": "python", "title": "Python", "category": "Programming", "duration": "6 Months"}
    ]
    return jsonify(courses), 200

@app.route('/api/profile', methods=['GET'])
@jwt_required()
def get_profile():
    current_user = get_jwt_identity()
    return jsonify(current_user), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
