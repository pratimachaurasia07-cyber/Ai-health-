#!/bin/bash

echo "Starting AI Health Assistant..."
echo

echo "Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "Error installing dependencies!"
    exit 1
fi

echo
echo "Building CSS..."
npm run build-css
if [ $? -ne 0 ]; then
    echo "Warning: CSS build failed, but continuing..."
fi

echo
echo "Starting server..."
echo "The application will be available at: http://localhost:3000"
echo "Press Ctrl+C to stop the server"
echo

npm start
