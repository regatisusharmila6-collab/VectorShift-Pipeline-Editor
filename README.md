# VectorShift Pipeline Editor

## Overview

A React Flow-based pipeline editor that allows users to create node-based workflows, connect nodes, detect text variables, and analyze pipelines using a FastAPI backend.

## Features

* Drag-and-drop node creation
* Input Node
* Output Node
* LLM Node
* Text Node
* Dynamic variable detection using `{{variable}}`
* Node connections using React Flow
* Pipeline submission
* Backend pipeline analysis
* DAG validation using NetworkX

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

http://localhost:3000

## Backend Setup

```bash
cd backend
pip install fastapi uvicorn networkx
uvicorn main:app --reload
```

Backend runs at:

http://127.0.0.1:8000

## API Endpoint

### POST /pipelines/parse

Returns:

* Number of nodes
* Number of edges
* DAG status

Example response:

```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

## Build for Production

```bash
cd frontend
npm run build
```
