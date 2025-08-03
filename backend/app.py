import http.server
import socketserver
import json
import os

PORT = 8000

class MyHttpRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/api/services':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            with open('backend/services.json', 'r') as f:
                self.wfile.write(f.read().encode())
        else:
            # Serve files from the frontend directory
            # The path needs to be adjusted to be relative to the root
            # as the server will be run from the root
            super().do_GET()

    def do_POST(self):
        if self.path == '/api/bookings':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            booking_data = json.loads(post_data)

            print(f"Received booking: {booking_data}")

            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {'status': 'success', 'booking': booking_data}
            self.wfile.write(json.dumps(response).encode())
        else:
            self.send_response(404)
            self.end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'X-Requested-With, Content-Type')
        self.end_headers()

# Change the current working directory to serve files from the root
# This allows serving frontend files correctly
os.chdir(os.path.join(os.path.dirname(__file__), '..'))

Handler = MyHttpRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print("serving at port", PORT)
    httpd.serve_forever()
