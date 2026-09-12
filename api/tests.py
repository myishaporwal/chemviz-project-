from django.test import TestCase
from rest_framework.test import APIClient
from django.core.files.uploadedfile import SimpleUploadedFile
from api.models import DatasetHistory

class ApiTestCase(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_upload_valid_csv(self):
        csv_content = b"Equipment Name,Type,Flowrate,Pressure,Temperature\nPump-1,Pump,120.0,5.2,110.0\n"
        uploaded_file = SimpleUploadedFile("test.csv", csv_content, content_type="text/csv")
        response = self.client.post('/api/upload/', {'file': uploaded_file}, format='multipart')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['summary']['total_equipment'], 1)

    def test_upload_invalid_csv_missing_column(self):
        csv_content = b"Equipment Name,Flowrate,Pressure,Temperature\nPump-1,120.0,5.2,110.0\n"
        uploaded_file = SimpleUploadedFile("invalid.csv", csv_content, content_type="text/csv")
        response = self.client.post('/api/upload/', {'file': uploaded_file}, format='multipart')
        self.assertEqual(response.status_code, 400)
        self.assertIn("Missing required columns", response.data['error'])

    def test_history_endpoint(self):
        DatasetHistory.objects.create(file_name="hist.csv", summary={"total_equipment": 5})
        response = self.client.get('/api/history/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)

    def test_pdf_report_generation(self):
        DatasetHistory.objects.create(
            file_name="report_test.csv",
            summary={
                "total_equipment": 1,
                "average_flowrate": 120.0,
                "average_pressure": 5.2,
                "average_temperature": 110.0,
                "type_distribution": {"Pump": 1}
            }
        )
        response = self.client.get('/api/report/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response['Content-Type'], 'application/pdf')
