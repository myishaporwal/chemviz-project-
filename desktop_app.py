import sys
import requests
import pandas as pd
import matplotlib.pyplot as plt
from PyQt5.QtWidgets import QApplication, QWidget, QPushButton, QFileDialog, QVBoxLayout, QLabel

class DesktopApp(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("Chemical Equipment Desktop App")
        self.resize(400, 200)

        self.label = QLabel("Upload a CSV to view summary and charts", self)

        self.upload_btn = QPushButton("Upload CSV")
        self.upload_btn.clicked.connect(self.upload_csv)

        self.chart_btn = QPushButton("Show Chart")
        self.chart_btn.clicked.connect(self.show_chart)

        layout = QVBoxLayout()
        layout.addWidget(self.label)
        layout.addWidget(self.upload_btn)
        layout.addWidget(self.chart_btn)

        self.setLayout(layout)
        self.summary = None

    def upload_csv(self):
        file_path, _ = QFileDialog.getOpenFileName(self, "Select CSV", "", "CSV Files (*.csv)")

        if file_path:
            files = {'file': open(file_path, 'rb')}
            res = requests.post("http://127.0.0.1:8000/api/upload/", files=files)

            if res.status_code == 200:
                self.summary = res.json()['summary']
                self.label.setText("Upload successful!")
            else:
                self.label.setText("Upload failed!")

    def show_chart(self):
        if not self.summary:
            self.label.setText("Upload CSV first!")
            return

        data = self.summary["type_distribution"]
        names = list(data.keys())
        counts = list(data.values())

        plt.bar(names, counts)
        plt.title("Equipment Type Distribution")
        plt.xlabel("Equipment Type")
        plt.ylabel("Count")
        plt.show()


app = QApplication(sys.argv)
window = DesktopApp()
window.show()
sys.exit(app.exec_())
