from flask import Flask,request,g
from flask_cors import CORS
import mysql.connector
import os
import re

app = Flask(__name__)
# CORS(app, origins=["http://localhost:5173"])
CORS(app, origins=[
    "https://frontend-zeta-five-40.vercel.app",
    re.compile(r"^https://frontend-[a-z0-9]+-abhishek-r3914s-projects\.vercel\.app$")
])

# db = mysql.connector.connect(host = "localhost",user = "root",password = "",database = "trustmarket")
# if db.is_connected():
#     print("Database Connected")
    
def get_db_connection():
    return mysql.connector.connect(
        host=os.environ.get("DB_HOST"),
        port=int(os.environ.get("DB_PORT", 4000)),
        user=os.environ.get("DB_USER"),
        password=os.environ.get("DB_PASSWORD"),
        database="trustmarket",
        ssl_ca=os.path.join(
            os.path.dirname(__file__), "ca.pem"
        ),
        ssl_verify_cert=True
    )


@app.before_request
def connect_database():
    if request.method != 'OPTIONS':
        g.db = get_db_connection()

@app.teardown_appcontext
def close_database(exception=None):
    db = g.pop('db', None)

    if db is not None and db.is_connected():
        db.close()    
    
    
@app.route('/',methods=['GET'])
def home():
    cursor = g.db.cursor(dictionary=True)
    query = "SELECT * FROM products WHERE product_id NOT IN (SELECT product_id FROM rental_request WHERE status = 'Ongoing')"
    cursor.execute(query)
    products = cursor.fetchall()
    cursor.close()
    return {"Products":products},200


@app.route('/signup',methods = ['POST'])  
def signup():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    phone = data.get('phone')
    password = data.get('password')
    
    cursor = g.db.cursor()
    query = "INSERT INTO users(name,email,phone,password)VALUES(%s,%s,%s,%s)"
    values = (name,email,phone,password)
    cursor.execute(query,values)
    g.db.commit()
    cursor.close()
    
    return {"message": "Signup successful"}, 201

@app.route('/login',methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    cursor = g.db.cursor(dictionary=True)
    query = "SELECT * FROM users WHERE email = %s"
    values = (email,)
    cursor.execute(query,values)
    user = cursor.fetchone()
    cursor.close()

    if user and user['password'] == password:
        return {
            "Message": "Login Successful",
            "user": {
                "name": user['name'],
                "email": user['email']
            }},200
    else:
        return {"Message":"Invalid email or password"},401
    
@app.route('/add-product',methods=['POST'])
def add_product():
    data = request.get_json()
    product_name = data.get('product_name')
    description = data.get('description')
    year = data.get('year')
    image = data.get('image')
    condition = data.get('condition')
    rent = data.get('rent')
    place = data.get('place')
    seller_email = data.get('seller_email')
    
    cursor = g.db.cursor()
    query = "INSERT INTO products(product_name,description,year,image,`condition`,rent,place,seller_email)VALUES(%s,%s,%s,%s,%s,%s,%s,%s)"
    values = (product_name,description,year,image,condition,rent,place,seller_email)
    cursor.execute(query,values)
    g.db.commit()
    cursor.close()
    return {"Message":"Product Added"},201

@app.route('/product-details/<int:product_id>',methods=['GET'])
def product_details(product_id):
    cursor = g.db.cursor(dictionary=True)
    query = "SELECT * FROM products WHERE product_id = %s"
    values = (product_id,)
    cursor.execute(query,values)
    product = cursor.fetchone()
    cursor.close()
    if not product:
        return {"Message":"Product not found"},404
    return {"Product":product}

@app.route('/profile',methods=['GET'])
def profile():
    email = request.args.get('email')
    cursor = g.db.cursor(dictionary=True)
    query = "SELECT name,email,phone FROM users WHERE email = %s"
    values = (email,)
    cursor.execute(query,values)
    details = cursor.fetchone()
    cursor.close()
    if not details:
        return {"Message":"User not found"},404
    return {"Details":details},200

@app.route('/rental-request',methods=['POST'])
def rental_request():
    data = request.get_json()
    product_id = data.get('product_id')
    requester_email = data.get('requester_email')
    cursor = g.db.cursor(dictionary=True)
    query_1 = "SELECT seller_email from products WHERE product_id = %s AND seller_email != %s"
    values_1 = (product_id,requester_email)
    cursor.execute(query_1,values_1)
    product = cursor.fetchone()
    if not product:
        cursor.close()
        return {"Message":"Product not found"},404
    seller_email = product['seller_email']
    query = "INSERT INTO rental_request(product_id,requester_email,seller_email,status)VALUES(%s,%s,%s,%s)"
    values = (product_id,requester_email,seller_email,'Pending')
    cursor.execute(query,values)
    g.db.commit()
    cursor.close()
    return {"Message":"Rental request sent"},201

@app.route('/rental-approval',methods=['POST'])
def rental_approval():
    data = request.get_json()
    request_id = data.get('request_id')
    status = data.get('status')
    seller_email = data.get('seller_email')
    if status not in ['Ongoing','Rejected']:
        return {"Message":"Invalid status"},400
    cursor = g.db.cursor()
    query = "UPDATE rental_request SET status = %s WHERE request_id = %s AND status = 'Pending' AND seller_email = %s"
    values = (status,request_id,seller_email)
    cursor.execute(query,values)
    g.db.commit()
    if cursor.rowcount>0:
        cursor.close()
        return {"Message":"Rental Request Updated"},200
    cursor.close()
    return {"Message":"Something wrong"},400
    

@app.route('/rented',methods = ['GET'])
def rented():
    email = request.args.get('email')
    cursor = g.db.cursor(dictionary=True)
    query = "SELECT * FROM rental_request WHERE requester_email = %s"
    values = (email,)
    cursor.execute(query,values)
    details = cursor.fetchall()
    for rental in details:
        product_id = rental['product_id']
        query_1 = "SELECT product_name,image,rent,place FROM products WHERE product_id = %s"
        values_1 = (product_id,)
        cursor.execute(query_1,values_1)
        product = cursor.fetchone()
        rental['product'] = product
    cursor.close()
    return {"Products":details},200

@app.route('/seller-requests',methods=['GET'])
def seller_requests():
    email = request.args.get('email')
    cursor = g.db.cursor(dictionary=True)
    query = "SELECT * FROM rental_request WHERE seller_email = %s"
    values = (email,)
    cursor.execute(query,values)
    rentals = cursor.fetchall()
    for rental in rentals:
        product_id = rental['product_id']
        query_1 = "SELECT product_name,image,rent,place FROM products WHERE product_id = %s"
        values_1 = (product_id,)
        cursor.execute(query_1,values_1)
        product = cursor.fetchone()
        rental['product'] = product
    cursor.close()
    return {"Requests":rentals},200

@app.route('/return-product',methods=['POST'])
def return_product():
    data = request.get_json()
    request_id = data.get('request_id')
    requester_email = data.get('requester_email')
    cursor = g.db.cursor()
    query = "UPDATE rental_request SET return_status = 'Requested' WHERE request_id = %s AND requester_email = %s AND status = 'Ongoing' AND return_status = 'Not Requested'"
    values = (request_id,requester_email)
    cursor.execute(query,values)
    g.db.commit()
    if cursor.rowcount>0:
        cursor.close()
        return {"Message":"Return Request Send"},200
    cursor.close()
    return {"Message":"Unable to send Request"},400


@app.route('/confirm-return',methods=['POST'])
def confirm_return():
    data = request.get_json()
    request_id = data.get('request_id')
    seller_email = data.get('seller_email')
    cursor = g.db.cursor()
    query = "UPDATE rental_request SET status = 'Returned',return_status = 'Confirmed' WHERE request_id = %s AND seller_email = %s AND status = 'Ongoing' AND return_status = 'Requested'"
    values = (request_id,seller_email)
    cursor.execute(query,values)
    g.db.commit()
    if cursor.rowcount>0:
        cursor.close()
        return {"Message":"Product return confirmed"},200
    cursor.close()
    return {"Message":"Return request not found"},404

@app.route('/return-notifications',methods=['GET'])
def return_notifications():
    email = request.args.get('email')
    cursor = g.db.cursor(dictionary=True)
    query = "SELECT * FROM rental_request WHERE seller_email = %s AND return_status = 'Requested'"
    values = (email,)
    cursor.execute(query,values)
    details = cursor.fetchall()
    for rental in details:
        product_id = rental['product_id']
        query_1 = "SELECT product_name,image,rent,place FROM products WHERE product_id = %s"
        values_1 = (product_id,)
        cursor.execute(query_1,values_1)
        product = cursor.fetchone()
        rental['product'] = product
    cursor.close()
    return {"Notifications":details},200


if __name__ == "__main__":
    app.run(debug = True)
    
    
    
    
