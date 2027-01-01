from fastapi import FastAPI, File, UploadFile, HTTPException

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello World"}

@app.post("/generate", status_code=201)
def generate_qr(url: str, image: UploadFile = None):
    if url=="":
        #Generate QR with no image
        raise HTTPException(status_code=400, detail="No url given")
    elif not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Upload images only")
    elif image==None:
        return {"message": "QR code generated"}
    #Generate QR with image
    return {"message": "QR code generated", "image":image.filename}