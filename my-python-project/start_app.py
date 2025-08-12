#!/usr/bin/env python3
"""
CRUD Application Startup Script
This script starts the Flask backend server and opens the frontend in your default browser.
"""

import subprocess
import sys
import time
import webbrowser
import os
from pathlib import Path

def main():
    print("🚀 Starting CRUD Application...")
    print("=" * 50)
    
    # Get the current directory
    current_dir = Path(__file__).parent
    frontend_path = current_dir / "frontend" / "public" / "crud-app.html"
    
    # Check if the HTML file exists
    if not frontend_path.exists():
        print("❌ Error: Frontend HTML file not found!")
        print(f"Expected location: {frontend_path}")
        return
    
    # Start the Flask server
    print("📡 Starting Flask backend server...")
    try:
        # Start the Flask server in a subprocess
        flask_process = subprocess.Popen([
            sys.executable, "src/main.py"
        ], cwd=current_dir)
        
        # Wait a moment for the server to start
        print("⏳ Waiting for server to start...")
        time.sleep(3)
        
        # Open the frontend in the default browser
        print("🌐 Opening frontend in browser...")
        webbrowser.open(f'file://{frontend_path.absolute()}')
        
        print("✅ Application started successfully!")
        print("=" * 50)
        print("📱 Frontend: HTML file opened in your browser")
        print("🔧 Backend: http://localhost:5000")
        print("📊 API: http://localhost:5000/api/users")
        print("=" * 50)
        print("💡 To stop the server, press Ctrl+C in this terminal")
        
        # Keep the script running
        try:
            flask_process.wait()
        except KeyboardInterrupt:
            print("\n🛑 Stopping server...")
            flask_process.terminate()
            print("✅ Server stopped successfully!")
            
    except Exception as e:
        print(f"❌ Error starting the application: {e}")
        return

if __name__ == "__main__":
    main()
