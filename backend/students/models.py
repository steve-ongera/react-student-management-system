from django.db import models

class Student(models.Model):
    reg_no = models.CharField(max_length=20, unique=True)
    first_name = models.CharField(max_length=80)
    last_name = models.CharField(max_length=80)
    email = models.EmailField(unique=True)
    date_of_birth = models.DateField(null=True, blank=True)
    department = models.CharField(max_length=120, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.reg_no} - {self.first_name} {self.last_name}"
