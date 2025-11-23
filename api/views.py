from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import status
import pandas as pd
from .models import DatasetHistory
from django.core.files.storage import FileSystemStorage


@api_view(['POST'])
def upload_csv(request):
    file = request.FILES.get('file')

    if not file:
        return Response({"error": "No file uploaded"}, status=400)

    # Save file temporarily
    fs = FileSystemStorage()
    filename = fs.save(file.name, file)
    file_path = fs.path(filename)

    # Read CSV with pandas
    df = pd.read_csv(file_path)

    # Create summary
    summary = {
        "total_equipment": len(df),
        "average_flowrate": float(df["Flowrate"].mean()),
        "average_pressure": float(df["Pressure"].mean()),
        "average_temperature": float(df["Temperature"].mean()),
        "type_distribution": df["Type"].value_counts().to_dict()
    }

    # Save history (keep max 5 entries)
    DatasetHistory.objects.create(
        file_name=file.name,
        summary=summary
    )

    if DatasetHistory.objects.count() > 5:
        DatasetHistory.objects.first().delete()

    return Response({
        "message": "File uploaded successfully",
        "summary": summary
    })


@api_view(['GET'])
def get_history(request):
    history = DatasetHistory.objects.order_by('-uploaded_at')[:5]
    data = [
        {
            "file_name": item.file_name,
            "uploaded_at": item.uploaded_at,
            "summary": item.summary
        }
        for item in history
    ]
    return Response(data)

from reportlab.pdfgen import canvas
from django.http import FileResponse
import io

@api_view(['GET'])
def generate_pdf(request):
    latest = DatasetHistory.objects.order_by('-uploaded_at').first()

    if not latest:
        return Response({"error": "No data available"}, status=400)

    buffer = io.BytesIO()
    p = canvas.Canvas(buffer)

    # Title
    p.drawString(100, 800, "Chemical Equipment Report")

    # Basic info
    p.drawString(100, 770, f"File: {latest.file_name}")
    p.drawString(100, 740, f"Total Equipment: {latest.summary['total_equipment']}")
    p.drawString(100, 720, f"Avg Flowrate: {latest.summary['average_flowrate']}")
    p.drawString(100, 700, f"Avg Pressure: {latest.summary['average_pressure']}")
    p.drawString(100, 680, f"Avg Temperature: {latest.summary['average_temperature']}")

    # Distribution
    p.drawString(100, 650, "Equipment Type Distribution:")

    y = 630
    for eq_type, count in latest.summary['type_distribution'].items():
        p.drawString(120, y, f"{eq_type}: {count}")
        y -= 20

    p.showPage()
    p.save()

    buffer.seek(0)
    return FileResponse(buffer, as_attachment=True, filename="report.pdf")
