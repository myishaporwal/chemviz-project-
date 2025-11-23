from django.db import models

class DatasetHistory(models.Model):
    file_name =models.CharField(max_length=255)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    summary = models.JSONField()
    
    def __str__(self):
        return self.file_name

# Create your models here.
