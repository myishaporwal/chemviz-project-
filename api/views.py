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

    if not file.name.endswith('.csv'):
        return Response({"error": "Only .csv files are supported"}, status=400)

    # Save file temporarily
    fs = FileSystemStorage()
    filename = fs.save(file.name, file)
    file_path = fs.path(filename)

    try:
        df = pd.read_csv(file_path)

        if df.empty:
            return Response({"error": "Uploaded CSV file is empty"}, status=400)

        required_cols = ["equipment_name", "type", "flowrate", "pressure", "temperature"]
        df_cols_normalized = [c.strip().lower().replace(" ", "_").replace("-", "_") for c in df.columns]
        col_map = {norm: orig for norm, orig in zip(df_cols_normalized, df.columns)}

        missing_cols = [c for c in required_cols if c not in col_map]
        if missing_cols:
            return Response({"error": f"Missing required columns: {', '.join(missing_cols)}"}, status=400)

        # Validate numeric columns
        for num_col in ["flowrate", "pressure", "temperature"]:
            orig_col = col_map[num_col]
            df[orig_col] = pd.to_numeric(df[orig_col], errors='coerce')
            if df[orig_col].isna().any():
                return Response({"error": f"Column '{orig_col}' contains invalid or missing numeric values"}, status=400)

        # Create summary
        summary = {
            "total_equipment": len(df),
            "average_flowrate": float(df[col_map["flowrate"]].mean()),
            "average_pressure": float(df[col_map["pressure"]].mean()),
            "average_temperature": float(df[col_map["temperature"]].mean()),
            "type_distribution": df[col_map["type"]].value_counts().to_dict()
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
    except Exception as e:
        return Response({"error": f"Failed to parse CSV file: {str(e)}"}, status=400)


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
