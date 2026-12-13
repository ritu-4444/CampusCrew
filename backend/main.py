
from typing import List

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel, ConfigDict, EmailStr

from database import Base, engine, SessionLocal
import models


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="CampusCrew API",
    description="Discover Events. Find Teammates. Build Together.",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Database connection
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ==============================
# EVENT SCHEMAS
# ==============================

class EventCreate(BaseModel):
    title: str
    description: str = ""
    category: str
    location: str = ""
    event_date: str = ""
    registration_link: str = ""


class EventResponse(EventCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)


class EventLinkUpdate(BaseModel):
    registration_link: str


# ==============================
# STUDENT SCHEMAS
# ==============================

class StudentCreate(BaseModel):
    name: str
    email: str
    skills: str = ""
    interests: str = ""
    bio: str = ""


class StudentResponse(StudentCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)


# ==============================
# TEAM REQUEST SCHEMAS
# ==============================

class TeamRequestCreate(BaseModel):
    student_id: int
    message: str = ""


class TeamRequestResponse(TeamRequestCreate):
    id: int
    status: str
    model_config = ConfigDict(from_attributes=True)


# ==============================
# HOME AND HEALTH ROUTES
# ==============================

@app.get("/")
def home():
    return {
        "message": "Welcome to CampusCrew API!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


# ==============================
# EVENT APIs
# ==============================

@app.post("/events", response_model=EventResponse)
def create_event(event: EventCreate, db: Session = Depends(get_db)):
    new_event = models.Event(**event.model_dump())

    db.add(new_event)
    db.commit()
    db.refresh(new_event)

    return new_event


@app.get("/events", response_model=List[EventResponse])
def get_events(db: Session = Depends(get_db)):
    return db.query(models.Event).all()


@app.patch("/events/{event_id}/registration")
def update_event_registration(
    event_id: int,
    data: EventLinkUpdate,
    db: Session = Depends(get_db)
):
    event = db.query(models.Event).filter(
        models.Event.id == event_id
    ).first()

    if not event:
        raise HTTPException(
            status_code=404,
            detail="Event not found"
        )

    event.registration_link = data.registration_link

    db.commit()
    db.refresh(event)

    return {
        "message": "Registration link updated successfully",
        "event": event
    }


# ==============================
# STUDENT PROFILE APIs
# ==============================

@app.post("/students", response_model=StudentResponse)
def create_student(student: StudentCreate, db: Session = Depends(get_db)):

    existing_student = db.query(models.Student).filter(
        models.Student.email == student.email
    ).first()

    if existing_student:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_student = models.Student(**student.model_dump())

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return new_student


@app.get("/students", response_model=List[StudentResponse])
def get_students(db: Session = Depends(get_db)):
    return db.query(models.Student).all()


# ==============================
# TEAM REQUEST APIs
# ==============================

@app.post("/team-requests", response_model=TeamRequestResponse)
def create_team_request(
    request: TeamRequestCreate,
    db: Session = Depends(get_db)
):
    student = db.query(models.Student).filter(
        models.Student.id == request.student_id
    ).first()

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    new_request = models.TeamRequest(**request.model_dump())

    db.add(new_request)
    db.commit()
    db.refresh(new_request)

    return new_request


@app.get("/team-requests", response_model=List[TeamRequestResponse])
def get_team_requests(db: Session = Depends(get_db)):
    return db.query(models.TeamRequest).all()
