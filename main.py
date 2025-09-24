from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from pydantic import BaseModel

app = FastAPI()

sample_data = [
    {"fname": "marie", "age": 24},
    {"fname": "gabi", "age": 22}
]


class Person(BaseModel):
    fname: str
    age: int


@app.get("/", response_class=HTMLResponse)
async def read_index():
    with open("index.html", "r") as file:
        return HTMLResponse(content=file.read())


@app.get("/get_data")
async def get_data():
    return sample_data


@app.post("/add_data")
async def add_data(person: Person):
    sample_data.append(person.dict())
    return {"message": "Person added", "data": person}
