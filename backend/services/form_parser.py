import pdfplumber
import pytesseract
from PIL import Image
import io


def extract_text_from_file(file_bytes: bytes, content_type: str) -> str:
    """
    Extract raw text from PDF, image, or plain text file.
    """
    if content_type == "application/pdf":
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
            text = ""
            for page in pdf.pages:
                text += page.extract_text() or ""
        return text

    elif content_type in ["image/png", "image/jpeg", "image/jpg"]:
        image = Image.open(io.BytesIO(file_bytes))
        return pytesseract.image_to_string(image)

    elif content_type == "text/plain":
        return file_bytes.decode("utf-8")

    else:
        raise ValueError(f"Unsupported file type: {content_type}")
