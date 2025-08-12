# movies-recommendation-system
The key components and architecture include:
![alt text](<Screenshot 2025-08-12 at 15-32-26 Vite React.png>)



## Features
- Movie search and recommendations based on semantic similarity
![alt text](<Screenshot 2025-08-12 at 15-32-56 Vite React.png>)
- Fast similarity computation using text embeddings
- Clean and intuitive user interface
- Efficient backend implementation in Node.js

## Project Structure
```
├── backend/                # Node.js backend server
│   ├── models/            # Data models
│   ├── routes/            # API endpoints
│   └── services/          # Business logic
├── frontend/              # React frontend application  
│   ├── components/        # Reusable UI components
│   ├── pages/            # Page components
│   └── services/         # API integration
└── ml/                   # Machine learning components
    ├── embeddings.py     # Text embedding generation
    └── similarity.py     # Similarity computation
```

## Technical Details
- **Frontend**: React.js with Material-UI components
- **Backend**: Node.js with Express.js
- **ML Model**: Hugging Face's all-MiniLM-L6-v2 for text embeddings
- **Database**: MongoDB for storing movie data and embeddings

## Getting Started
1. Clone this repository
2. Install dependencies for frontend and backend
3. Set up MongoDB database
4. Start backend server
5. Launch frontend application

## Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

